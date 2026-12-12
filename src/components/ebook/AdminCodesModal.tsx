import React, { useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../../firebase';
import { downloadEbookPdf } from '../../utils/downloadEbookPdf';

interface AdminCodesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnterAdminReader: () => void;
}

interface AccessCodeRecord {
  id: string;
  code: string;
  label: string;
  buyerName: string;
  status: 'active' | 'revoked';
  maxUses: number;
  createdByUid: string;
  createdAtIso: string;
}

interface OrderRecord {
  id: string;
  buyerName: string;
  city: string;
  phone: string;
  paymentMethod: 'virement' | 'cashplus';
  amountMad: number;
  status: 'pending' | 'verified' | 'cancelled';
  notes: string;
  createdAtIso: string;
}

const ADMIN_EMAIL_SHA256 = 'd8a5571cf936d659e9b1490db5144e6cd1cc9f75ac2134575d9c9948c63998f5';

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value.trim().toLowerCase());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateRandomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const block = (len: number) =>
    Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `PEPS-${block(4)}-${block(4)}`;
}

export const AdminCodesModal: React.FC<AdminCodesModalProps> = ({
  isOpen,
  onClose,
  onEnterAdminReader,
}) => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [tab, setTab] = useState<'codes' | 'orders'>('codes');

  const [codes, setCodes] = useState<AccessCodeRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  // New code form
  const [newCode, setNewCode] = useState(generateRandomCode());
  const [newLabel, setNewLabel] = useState('Licence Établissement');
  const [newBuyerName, setNewBuyerName] = useState('');
  const [creatingCode, setCreatingCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (!u) {
        setIsAdmin(false);
        return;
      }
      if (u.email && u.emailVerified) {
        try {
          const emailHash = await sha256Hex(u.email);
          if (emailHash === ADMIN_EMAIL_SHA256) {
            setIsAdmin(true);
            return;
          }
        } catch {
          // fallback to Firestore admins collection check below
        }
      }
      try {
        const adminSnap = await getDoc(doc(db, 'admins', u.uid));
        setIsAdmin(adminSnap.exists());
      } catch {
        setIsAdmin(false);
      }
    });
    return () => unsub();
  }, []);

  const loadAdminCollections = async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    try {
      const codesSnap = await getDocs(
        query(collection(db, 'ebook_access_codes'), orderBy('createdAtIso', 'desc'))
      );
      setCodes(
        codesSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<AccessCodeRecord, 'id'>),
        }))
      );

      const ordersSnap = await getDocs(
        query(collection(db, 'ebook_orders'), orderBy('createdAtIso', 'desc'))
      );
      setOrders(
        ordersSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<OrderRecord, 'id'>),
        }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'ebook_access_codes / ebook_orders');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (isOpen && isAdmin) {
      loadAdminCollections();
    }
  }, [isOpen, isAdmin]);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('Connexion Google échouée. Réessayez.');
      }
    }
  };

  const handleCreateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    const cleanCode = newCode.trim().toUpperCase();
    const cleanLabel = newLabel.trim() || 'Accès Standard';
    const cleanBuyer = newBuyerName.trim();
    if (!/^[A-Z0-9\-]{6,32}$/.test(cleanCode)) {
      setAuthError('Code invalide (6 à 32 caractères A-Z, 0-9, tiret).');
      return;
    }

    setCreatingCode(true);
    setAuthError(null);
    try {
      await setDoc(doc(db, 'ebook_access_codes', cleanCode), {
        code: cleanCode,
        label: cleanLabel.slice(0, 80),
        buyerName: cleanBuyer.slice(0, 80),
        status: 'active',
        maxUses: 100,
        createdByUid: user.uid,
        createdAtIso: new Date().toISOString(),
      });
      setNewCode(generateRandomCode());
      setNewBuyerName('');
      await loadAdminCollections();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `ebook_access_codes/${cleanCode}`);
    } finally {
      setCreatingCode(false);
    }
  };

  const toggleCodeStatus = async (item: AccessCodeRecord) => {
    const nextStatus = item.status === 'active' ? 'revoked' : 'active';
    try {
      await updateDoc(doc(db, 'ebook_access_codes', item.id), {
        status: nextStatus,
      });
      await loadAdminCollections();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `ebook_access_codes/${item.id}`);
    }
  };

  const updateOrderStatus = async (
    order: OrderRecord,
    nextStatus: 'pending' | 'verified' | 'cancelled'
  ) => {
    try {
      await updateDoc(doc(db, 'ebook_orders', order.id), {
        status: nextStatus,
      });
      await loadAdminCollections();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `ebook_orders/${order.id}`);
    }
  };

  const copyWhatsAppDelivery = async (item: AccessCodeRecord) => {
    const txt = `Bonjour ${item.buyerName || 'collègue'},\nVotre paiement est validé ! Voici votre code d'accès pour "Le Grand Guide EPS : +300 Situations d'Apprentissages" :\n\nCode : ${item.code}\nLien : https://profeps.ma/espace-membre-ebook.html\n\nEntrez simplement ce code dans la rubrique "Accès membre" pour ouvrir les +300 fiches et exporter le PDF (650 pages).`;
    try {
      await navigator.clipboard.writeText(txt);
      setCopiedCode(item.code);
      setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Console Administration Codes & Commandes"
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E4E2DA] dark:border-[#24304F] bg-white dark:bg-[#131E3A] text-[#0E1633] dark:text-[#E8ECFA] p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E2DA] dark:border-[#24304F] pb-4 mb-5">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#3347D6] dark:text-[#8FA0FF] font-bold">
              ProfEPS.ma · Administration
            </div>
            <h2 className="font-display text-xl font-extrabold">
              Gestion des Codes d’Accès &amp; Commandes Ebook
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg border border-[#E4E2DA] dark:border-[#24304F] text-sm font-bold"
          >
            Fermer
          </button>
        </div>

        {!user ? (
          <div className="py-8 text-center space-y-4">
            <p className="text-sm text-[#475569] dark:text-[#9AA6C4]">
              Connectez-vous avec le compte Google administrateur pour gérer les codes d’accès et
              les commandes reçues.
            </p>
            {authError && <p className="text-xs font-semibold text-[#DC2626]">{authError}</p>}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="px-6 py-3 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] text-white font-bold text-sm"
            >
              Connexion Google Administrateur
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="py-8 text-center space-y-4">
            <p className="text-sm text-[#DC2626] font-semibold">
              Compte non autorisé ({user.email}). Seul l’administrateur ProfEPS peut gérer les codes.
            </p>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="px-4 py-2 rounded-lg border border-[#CBD5E1] text-sm font-semibold"
            >
              Se déconnecter
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Admin Actions Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTab('codes')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold ${
                    tab === 'codes'
                      ? 'bg-[#3347D6] text-white'
                      : 'border border-[#E4E2DA] dark:border-[#24304F]'
                  }`}
                >
                  Codes d’accès ({codes.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTab('orders')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold ${
                    tab === 'orders'
                      ? 'bg-[#3347D6] text-white'
                      : 'border border-[#E4E2DA] dark:border-[#24304F]'
                  }`}
                >
                  Commandes ({orders.length})
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={downloadingPdf}
                  onClick={async () => {
                    setAuthError(null);
                    setDownloadingPdf(true);
                    try {
                      await downloadEbookPdf({ scope: 'book' });
                    } catch (err) {
                      setAuthError(
                        err instanceof Error ? err.message : 'Erreur téléchargement PDF.'
                      );
                    } finally {
                      setDownloadingPdf(false);
                    }
                  }}
                  className="px-3.5 py-2 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] disabled:opacity-60 text-white text-xs font-bold"
                >
                  {downloadingPdf
                    ? 'Téléchargement...'
                    : 'Télécharger le PDF Complet (350 p.)'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEnterAdminReader();
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold"
                >
                  Ouvrir le Lecteur Complet (Admin)
                </button>
                <button
                  type="button"
                  onClick={() => signOut(auth)}
                  className="px-3 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] text-xs font-semibold"
                >
                  Déconnexion
                </button>
              </div>
            </div>

            {tab === 'codes' ? (
              <div className="space-y-5">
                {/* Create New Code Form */}
                <form
                  onSubmit={handleCreateCode}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-xl border border-[#E4E2DA] dark:border-[#24304F] bg-[#FBFAF7] dark:bg-[#0B1226] p-4 items-end"
                >
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-bold uppercase text-[#475569] mb-1">
                      Code d’accès
                    </label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        required
                        value={newCode}
                        onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                        className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] px-3 py-2 font-mono text-sm font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => setNewCode(generateRandomCode())}
                        className="px-2.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#24304F] text-xs font-bold"
                      >
                        Aléa
                      </button>
                    </div>
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold uppercase text-[#475569] mb-1">
                      Acheteur / Établissement
                    </label>
                    <input
                      type="text"
                      value={newBuyerName}
                      onChange={(e) => setNewBuyerName(e.target.value)}
                      placeholder="Nom client"
                      className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold uppercase text-[#475569] mb-1">
                      Libellé
                    </label>
                    <input
                      type="text"
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#24304F] bg-white dark:bg-[#131E3A] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={creatingCode}
                      className="w-full py-2 px-3 rounded-lg bg-[#3347D6] hover:bg-[#2434A8] text-white text-sm font-bold"
                    >
                      Créer
                    </button>
                  </div>
                </form>

                {authError && <p className="text-xs font-semibold text-[#DC2626]">{authError}</p>}

                {/* Codes Table */}
                {loadingData ? (
                  <p className="text-sm text-[#475569]">Chargement...</p>
                ) : (
                  <div className="overflow-x-auto border border-[#E4E2DA] dark:border-[#24304F] rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#FBFAF7] dark:bg-[#0B1226] border-b border-[#E4E2DA] dark:border-[#24304F]">
                          <th className="py-2.5 px-3 font-mono">Code</th>
                          <th className="py-2.5 px-3">Client / Libellé</th>
                          <th className="py-2.5 px-3">Statut</th>
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E4E2DA] dark:divide-[#24304F]">
                        {codes.map((c) => (
                          <tr key={c.id}>
                            <td className="py-2.5 px-3 font-mono font-bold text-[#3347D6] dark:text-[#8FA0FF]">
                              {c.code}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-semibold">{c.buyerName || '—'}</div>
                              <div className="text-[11px] text-[#64748B]">{c.label}</div>
                            </td>
                            <td className="py-2.5 px-3 font-mono font-bold">
                              <span
                                className={
                                  c.status === 'active' ? 'text-[#059669]' : 'text-[#DC2626]'
                                }
                              >
                                {c.status === 'active' ? 'ACTIF' : 'RÉVOQUÉ'}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => copyWhatsAppDelivery(c)}
                                className="px-2.5 py-1 rounded border border-[#CBD5E1] dark:border-[#24304F] font-semibold"
                              >
                                {copiedCode === c.code ? 'Copié ✓' : 'Copier WhatsApp'}
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleCodeStatus(c)}
                                className="px-2.5 py-1 rounded border border-[#CBD5E1] dark:border-[#24304F] font-semibold"
                              >
                                {c.status === 'active' ? 'Révoquer' : 'Réactiver'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto border border-[#E4E2DA] dark:border-[#24304F] rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FBFAF7] dark:bg-[#0B1226] border-b border-[#E4E2DA] dark:border-[#24304F]">
                      <th className="py-2.5 px-3">Client / Ville</th>
                      <th className="py-2.5 px-3">WhatsApp</th>
                      <th className="py-2.5 px-3">Paiement</th>
                      <th className="py-2.5 px-3">Statut</th>
                      <th className="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E2DA] dark:divide-[#24304F]">
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="py-2.5 px-3">
                          <div className="font-bold">{o.buyerName}</div>
                          <div className="text-[11px] text-[#64748B]">{o.city}</div>
                          {o.notes && <div className="text-[11px] text-[#475569]">{o.notes}</div>}
                        </td>
                        <td className="py-2.5 px-3 font-mono">{o.phone}</td>
                        <td className="py-2.5 px-3 font-mono">
                          {o.paymentMethod.toUpperCase()} · {o.amountMad} DH
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold">
                          <span
                            className={
                              o.status === 'verified'
                                ? 'text-[#059669]'
                                : o.status === 'cancelled'
                                ? 'text-[#DC2626]'
                                : 'text-[#D97706]'
                            }
                          >
                            {o.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right space-x-1.5">
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(o, 'verified')}
                            className="px-2 py-1 rounded border border-[#059669] text-[#059669] font-semibold"
                          >
                            Valider
                          </button>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(o, 'cancelled')}
                            className="px-2 py-1 rounded border border-[#DC2626] text-[#DC2626] font-semibold"
                          >
                            Annuler
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
