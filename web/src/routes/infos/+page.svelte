<script>
	import { pb } from '#lib/pb.js';

	let pages = $state([]);
	let loading = $state(true);
	let error = $state('');

	$effect(() => {
		pb.collection('info_pages')
			.getFullList({ sort: 'order,title', fields: 'id,slug,title,section' })
			.then((items) => (pages = items))
			.catch(() => (error = 'Impossible de charger les infos pour le moment.'))
			.finally(() => (loading = false));
	});
</script>

<h1>Infos</h1>

{#if loading}
	<p class="muted">Chargement…</p>
{:else if error}
	<p class="error">{error}</p>
{:else if pages.length === 0}
	<p class="muted">La FAQ arrive bientôt.</p>
{:else}
	<ul class="list">
		{#each pages as p (p.id)}
			<li class="card">{p.title}</li>
		{/each}
	</ul>
{/if}

<style>
	.list {
		list-style: none;
		padding: 0;
		margin: 0;
	}
</style>
