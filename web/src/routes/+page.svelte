<script>
	import { pb } from '#lib/pb.js';

	const name = pb.authStore.record?.name;
</script>

<h1>Maintenant</h1>
<p class="muted small">Le tableau de la cantine fait foi.</p>

<section class="card">
	<h2>{name ? `Coucou ${name} !` : 'Coucou !'}</h2>
	<p>
		Ici, tu verras bientôt ce qui se passe en ce moment et juste après, ainsi que ton prochain
		truc.
	</p>
</section>

<section class="card">
	<h2>En attendant</h2>
	<p>Les <a href="/infos">infos pratiques</a> et les <a href="/urgences">urgences</a> sont déjà là.</p>
</section>
