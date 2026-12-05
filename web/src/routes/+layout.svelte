<script>
	import '../app.css';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { pb } from '#lib/pb.js';

	let { children } = $props();

	// Pages accessibles sans être connecté·e (les urgences doivent toujours l'être).
	const PUBLIC = ['/connexion', '/auth/callback', '/urgences'];

	let loggedIn = $state(pb.authStore.isValid);
	let online = $state(typeof navigator === 'undefined' ? true : navigator.onLine);

	$effect(() => pb.authStore.onChange(() => (loggedIn = pb.authStore.isValid)));

	$effect(() => {
		const up = () => (online = true);
		const down = () => (online = false);
		window.addEventListener('online', up);
		window.addEventListener('offline', down);
		return () => {
			window.removeEventListener('online', up);
			window.removeEventListener('offline', down);
		};
	});

	$effect(() => {
		if (!loggedIn && !PUBLIC.includes(page.url.pathname)) {
			goto('/connexion', { replaceState: true });
		}
	});

	const nav = [
		{ href: '/', label: 'Maintenant', icon: '◐' },
		{ href: '/infos', label: 'Infos', icon: 'ⓘ' },
		{ href: '/urgences', label: 'Urgences', icon: '✚', danger: true },
		{ href: '/moi', label: 'Moi', icon: '☺' }
	];
</script>

{#if !online}
	<div class="offline" role="status">Hors ligne : tu vois la dernière version enregistrée.</div>
{/if}

<main>
	{@render children()}
</main>

{#if loggedIn}
	<nav aria-label="Navigation principale">
		{#each nav as item (item.href)}
			<a
				href={item.href}
				class:active={page.url.pathname === item.href}
				class:danger={item.danger}
				aria-current={page.url.pathname === item.href ? 'page' : undefined}
			>
				<span class="icon" aria-hidden="true">{item.icon}</span>
				<span>{item.label}</span>
			</a>
		{/each}
	</nav>
{/if}

<style>
	main {
		max-width: 40rem;
		margin: 0 auto;
		padding: 1rem 1rem calc(var(--nav-height) + 1.5rem + env(safe-area-inset-bottom));
	}

	.offline {
		background: var(--surface-2);
		color: var(--muted);
		text-align: center;
		font-size: 0.85rem;
		padding: 0.4rem;
	}

	nav {
		position: fixed;
		inset: auto 0 0 0;
		height: calc(var(--nav-height) + env(safe-area-inset-bottom));
		padding-bottom: env(safe-area-inset-bottom);
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		background: var(--surface);
		border-top: 1px solid var(--surface-2);
	}

	nav a {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		font-size: 0.75rem;
		color: var(--muted);
		text-decoration: none;
	}

	nav a .icon {
		font-size: 1.3rem;
	}

	nav a.active {
		color: var(--text);
	}

	nav a.danger {
		color: var(--danger);
	}
</style>
