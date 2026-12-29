// Google sign-in as a plain visit to Google's own page and back, so no outside script ever runs inside Ledger.
import { GoogleAuthProvider, signInWithCredential } from '../vendor/firebase.js';
const KEY = 'ledger-signin';
const token = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2, '0')).join('');
const here = () => location.origin + location.pathname.replace(/index\.html$/, '');

export function startSignIn(clientId) {
  const want = { state: token(), nonce: token(), at: Date.now() };
  localStorage.setItem(KEY, JSON.stringify(want));
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
    client_id: clientId, redirect_uri: here(), response_type: 'id_token', scope: 'openid email',
    state: want.state, nonce: want.nonce, prompt: 'select_account' }));
}
const claims = jwt => JSON.parse(new TextDecoder().decode(Uint8Array.from(
  atob(jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));

// returns true when this page load is the way back from Google
export async function finishSignIn(auth) {
  const back = new URLSearchParams(location.hash.slice(1));
  if (!back.has('id_token') && !back.has('error')) return false;
  history.replaceState(null, '', here());
  let want = null;
  try { want = JSON.parse(localStorage.getItem(KEY)); } catch {}
  localStorage.removeItem(KEY);
  if (back.has('error')) throw new Error(back.get('error'));
  const id = back.get('id_token');
  // the answer must belong to the request this device made in the last 10 minutes
  if (!want || back.get('state') !== want.state || claims(id).nonce !== want.nonce || Date.now() - want.at > 6e5) throw new Error('stale_sign_in');
  await signInWithCredential(auth, GoogleAuthProvider.credential(id));
  return true;
}
