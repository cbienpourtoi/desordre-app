<script>
	import { goto } from '$app/navigation';
	import { pb } from '#lib/pb.js';
	import { logout } from '#lib/auth.js';

	const user = pb.authStore.record;
	const ROLE_LABELS = { orga: 'Orga', scribe: 'Scribe', pax: 'Participataire' };

	let confirming = $state(false);
	let error = $state('');

	function signOut() {
		logout();
		goto('/connexion', { replaceState: true });
	}

	async function deleteAccount() {
		error = '';
		try {
			await pb.collection('users').delete(user.id);
			signOut();
		} catch {
			error = 'La suppression a échoué, réessaie plus tard.';
		}
	}
</script>

<h1>Moi</h1>

{#if user}
	<section class="card">
		<h2>{user.name || 'Sans pseudo'}</h2>
		<p class="muted">{ROLE_LABELS[user.role] ?? 'Participataire'}</p>
		<button onclick={signOut}>Me déconnecter</button>
	</section>

	<section class="card">
		<h2>Mes données</h2>
		<p class="small">
			L'appli ne garde que ton pseudo, ton ID Discord et ton rôle. Tout est effacé
			automatiquement le 10 janvier 2027.
		</p>
		{#if confirming}
			<p>Supprimer ton compte et tout ce qui y est lié ?</p>
			<button class="danger" onclick={deleteAccount}>Oui, supprimer</button>
			<button onclick={() => (confirming = false)}>Annuler</button>
		{:else}
			<button onclick={() => (confirming = true)}>Supprimer mon compte</button>
		{/if}
		{#if error}<p class="error">{error}</p>{/if}
	</section>
{/if}
