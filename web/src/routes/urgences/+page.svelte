<script>
	// Les numéros essentiels sont écrits en dur : ils doivent marcher hors ligne,
	// même sans être connecté·e. Les autres contacts viendront de l'admin (lot P1).
	const ADDRESS = 'Les Belmondières, 72350 Brûlon';

	let copied = $state(false);

	async function copyAddress() {
		try {
			await navigator.clipboard.writeText(ADDRESS);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}
</script>

<h1>Urgences</h1>

<section class="grid">
	<a class="button danger big" href="tel:15">
		<strong>15</strong><span>SAMU, urgence médicale</span>
	</a>
	<a class="button danger big" href="tel:112">
		<strong>112</strong><span>Urgences, depuis tout téléphone</span>
	</a>
	<a class="button big" href="sms:114">
		<strong>114</strong><span>Urgences par SMS (sourd·es, ou si tu ne peux pas parler)</span>
	</a>
	<a class="button big" href="tel:3237">
		<strong>3237</strong><span>Pharmacie de garde</span>
	</a>
</section>

<section class="card">
	<h2>Adresse du lieu, à donner aux secours</h2>
	<p class="address">{ADDRESS}</p>
	<button onclick={copyAddress}>{copied ? 'Adresse copiée' : "Copier l'adresse"}</button>
</section>

<section class="card">
	<h2>Sur place</h2>
	<p>
		Le support émo porte un signe distinctif (collier, bracelet, couronne de fleurs). Tu peux
		aussi passer par l'enveloppe support émo ou demander sur Discord.
	</p>
	<p class="muted small">Les pharmacies, hôpitaux et contacts externes arrivent bientôt ici.</p>
</section>

<style>
	.grid {
		display: grid;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.big {
		flex-direction: column;
		align-items: flex-start;
		min-height: 72px;
		text-align: left;
	}

	.big strong {
		font-size: 1.6rem;
		line-height: 1;
	}

	.big span {
		font-size: 0.9rem;
	}

	.address {
		font-size: 1.15rem;
		font-weight: 600;
	}
</style>
