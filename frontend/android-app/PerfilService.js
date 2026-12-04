import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase/firebaseconfig';

function uidAtual() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Usuário não autenticado.');
  return uid;
}

export async function carregarNome() {
  const snap = await getDoc(doc(db, 'usuarios', uidAtual()));
  if (!snap.exists()) return '';
  return String(snap.data().nome || '');
}


export async function salvarNome(nome) {
  await setDoc(doc(db, 'usuarios', uidAtual()), { nome: nome.trim() }, { merge: true });
}