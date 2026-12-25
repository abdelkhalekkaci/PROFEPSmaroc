/**
 * firebase-entry.mjs — source of public/assets/profeps-auth.js (ProfEPS member space, 2026-12-25).
 * Bundled by scripts/build-account-bundle.mjs (esbuild). Loaded on demand only:
 * connexion.html, mon-espace.html, and when a signed-in visitor saves a favourite or a QCM score.
 *
 * Data model (Firestore, database from firebase-applet-config.json):
 *   users/{uid}                 profile (map), favorites (array), qcm (map), createdAtIso, updatedAtIso
 *   users/{uid}/classes/{id}    name, niveau, annee, etablissement, students (array), createdAtIso, updatedAtIso
 * Security: firestore.rules lets each user read and write only their own documents.
 */
import { initializeApp } from 'firebase/app';
import {
  getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signInWithPopup, signInWithRedirect, getRedirectResult, GoogleAuthProvider, sendPasswordResetEmail,
  sendEmailVerification, updateProfile, signOut, deleteUser, browserLocalPersistence, setPersistence,
} from 'firebase/auth';
import {
  getFirestore, doc, getDoc, setDoc, getDocs, deleteDoc, collection,
} from 'firebase/firestore/lite';
import cfg from '../../firebase-applet-config.json' with { type: 'json' };

const app = initializeApp({
  apiKey: cfg.apiKey, authDomain: cfg.authDomain, projectId: cfg.projectId,
  storageBucket: cfg.storageBucket, messagingSenderId: cfg.messagingSenderId, appId: cfg.appId,
});
const auth = getAuth(app);
auth.languageCode = 'fr';
const db = getFirestore(app, cfg.firestoreDatabaseId);
setPersistence(auth, browserLocalPersistence).catch(() => {});

const HINT = 'profeps_user';
const nowIso = () => new Date().toISOString();

function writeHint(u) {
  try {
    if (u) {
      localStorage.setItem(HINT, JSON.stringify({
        uid: u.uid, name: u.displayName || '', email: u.email || '', photo: u.photoURL || '',
      }));
    } else localStorage.removeItem(HINT);
    window.dispatchEvent(new CustomEvent('peps:auth', { detail: u ? { uid: u.uid } : null }));
  } catch (e) { /* storage blocked */ }
}

let ready;
const readyP = new Promise((r) => { ready = r; });
let current = null;
onAuthStateChanged(auth, (u) => { current = u; writeHint(u); ready(u); });
getRedirectResult(auth).catch(() => {});

function requireUser() {
  if (!current) throw Object.assign(new Error('not-signed-in'), { code: 'auth/not-signed-in' });
  return current;
}
const userRef = (uid) => doc(db, 'users', uid);

/** Ensure the user document exists (first sign-in). */
async function ensureDoc(u, extraProfile) {
  const ref = userRef(u.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data();
  const data = {
    profile: {
      displayName: (extraProfile && extraProfile.displayName) || u.displayName || '',
      email: u.email || '', etablissement: '', ville: '', cycle: '', matiere: 'EPS', statut: '',
      experience: '', concoursCible: '', dateConcours: '', ...(extraProfile || {}),
    },
    favorites: [], qcm: {}, createdAtIso: nowIso(), updatedAtIso: nowIso(),
  };
  await setDoc(ref, data);
  return data;
}

const api = {
  ready: () => readyP,
  user: () => current,

  async signUp({ name, email, password }) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) await updateProfile(cred.user, { displayName: name });
    writeHint(cred.user);
    sendEmailVerification(cred.user).catch(() => {});
    await ensureDoc(cred.user, { displayName: name || '' });
    return cred.user;
  },
  async signIn({ email, password }) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    await ensureDoc(cred.user);
    return cred.user;
  },
  async signInGoogle() {
    const p = new GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    try {
      const cred = await signInWithPopup(auth, p);
      await ensureDoc(cred.user);
      return cred.user;
    } catch (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) {
        await signInWithRedirect(auth, p);
        return null;
      }
      throw e;
    }
  },
  resetPassword: (email) => sendPasswordResetEmail(auth, email),
  resendVerification: () => sendEmailVerification(requireUser()),
  async signOut() { await signOut(auth); writeHint(null); },

  async getData() {
    const u = requireUser();
    return ensureDoc(u);
  },
  /** Merge a partial update into users/{uid} (top-level keys only: profile, favorites, qcm). */
  async save(partial) {
    const u = requireUser();
    await setDoc(userRef(u.uid), { ...partial, updatedAtIso: nowIso() }, { merge: true });
    if (partial.profile && partial.profile.displayName !== undefined && partial.profile.displayName !== u.displayName) {
      await updateProfile(u, { displayName: partial.profile.displayName }).catch(() => {});
      writeHint(u);
    }
  },
  async toggleFavorite(fav) {
    const data = await api.getData();
    const list = Array.isArray(data.favorites) ? data.favorites : [];
    const i = list.findIndex((f) => f.u === fav.u);
    let on;
    if (i >= 0) { list.splice(i, 1); on = false; } else {
      list.unshift({ u: fav.u, t: String(fav.t || fav.u).slice(0, 180), c: String(fav.c || '').slice(0, 40), d: nowIso() });
      if (list.length > 300) list.length = 300;
      on = true;
    }
    await api.save({ favorites: list });
    return on;
  },
  async recordQcm(results) {
    const data = await api.getData();
    const qcm = data.qcm && typeof data.qcm === 'object' ? data.qcm : {};
    for (const r of results) {
      const key = String(r.slug).replace(/[^a-z0-9-]/gi, '').slice(0, 90);
      if (!key) continue;
      const prev = qcm[key] || { n: 0, best: 0 };
      qcm[key] = {
        t: String(r.t || key).slice(0, 140), m: String(r.m || '').slice(0, 30),
        last: r.pct, best: Math.max(prev.best || 0, r.pct), n: (prev.n || 0) + 1, d: r.d || nowIso(),
      };
    }
    await api.save({ qcm });
    return qcm;
  },

  async listClasses() {
    const u = requireUser();
    const snap = await getDocs(collection(db, 'users', u.uid, 'classes'));
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => String(b.updatedAtIso || '').localeCompare(String(a.updatedAtIso || '')));
  },
  async saveClass(id, data) {
    const u = requireUser();
    const cid = id || `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
    const ref = doc(db, 'users', u.uid, 'classes', cid);
    const body = { ...data, updatedAtIso: nowIso() };
    if (!id) body.createdAtIso = body.updatedAtIso;
    await setDoc(ref, body, { merge: true });
    return cid;
  },
  async deleteClass(id) {
    const u = requireUser();
    await deleteDoc(doc(db, 'users', u.uid, 'classes', id));
  },
  async exportAll() {
    const data = await api.getData();
    const classes = await api.listClasses();
    return { exportedAt: nowIso(), account: { email: current.email, uid: current.uid }, ...data, classes };
  },
  /** Delete classes, user document, then the auth account (may need a recent sign-in). */
  async deleteAccount() {
    const u = requireUser();
    const classes = await api.listClasses();
    for (const c of classes) await api.deleteClass(c.id);
    await deleteDoc(userRef(u.uid));
    await deleteUser(u);
    writeHint(null);
  },
};

window.PEPSAuth = api;
window.dispatchEvent(new CustomEvent('peps:auth-ready'));
export default api;
