<script lang="ts">
	interface ScopeTag {
		label: string;
		tilt: number;
		activeColor: string;
	}

	const STUDIO_EMAIL = 'gorbekhan@yahoo.com';

	const SCOPE_TAGS: ScopeTag[] = [
		{ label: '[Brand Identity]', tilt: -3.5, activeColor: '#FFE600' },
		{ label: '[Creative Website]', tilt: 2.8, activeColor: '#1CD4FF' },
		{ label: '[Interactive Toy]', tilt: -2.5, activeColor: '#FF5E5B' },
		{ label: '[Weird Idea]', tilt: 3.8, activeColor: '#FFE600' }
	];

	let selectedScopes = $state<string[]>(['[Creative Website]']);
	let name = $state('');
	let contact = $state('');
	let brief = $state('');
	let submitted = $state(false);
	let copied = $state(false);

	function toggleScope(label: string) {
		if (selectedScopes.includes(label)) {
			selectedScopes = selectedScopes.filter((s) => s !== label);
		} else {
			selectedScopes = [...selectedScopes, label];
		}
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!name.trim() || !contact.trim()) return;

		const scopesText = selectedScopes.length ? selectedScopes.join(', ') : '[Custom Project]';
		const subject = `[Cat in the Egg] New Inquiry from ${name.trim()} — ${scopesText}`;
		const body = [
			`Name: ${name.trim()}`,
			`Contact: ${contact.trim()}`,
			`Scope: ${scopesText}`,
			'',
			'Project Brief:',
			brief.trim() || '(No brief provided)'
		].join('\n');

		const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
		window.location.href = mailtoUrl;
		submitted = true;
	}

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(STUDIO_EMAIL);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			window.location.href = `mailto:${STUDIO_EMAIL}`;
		}
	}

	function resetForm() {
		submitted = false;
		name = '';
		contact = '';
		brief = '';
	}
</script>

<footer id="contact" class="contact-section" aria-label="Contact — Crack a New Idea">
	<div class="contact-inner">
		<div class="contact-card nb-card">
			<div class="contact-left">
				<span class="nb-badge" style:background-color="var(--yellow)">04 // CONTACT</span>
				<h2 class="contact-title">Crack a New Idea</h2>
				<p class="contact-copy">
					Got a brand that needs teeth, a website that should feel alive, or a weird interactive
					experiment? Pick your scope and drop us a note.
				</p>

				<div class="scope-group" role="group" aria-label="Project scope tags">
					{#each SCOPE_TAGS as tag}
						{@const isSelected = selectedScopes.includes(tag.label)}
						<button
							type="button"
							class="scope-tag nb-interactive"
							class:is-selected={isSelected}
							style:background-color={isSelected ? tag.activeColor : 'var(--cream)'}
							style:color={isSelected && tag.activeColor === '#FF5E5B' ? 'var(--cream)' : 'var(--ink)'}
							style:transform={isSelected
								? `rotate(${tag.tilt}deg) translate(-2px, -2px)`
								: 'rotate(0deg)'}
							onclick={() => toggleScope(tag.label)}
							aria-pressed={isSelected}
						>
							{tag.label}
						</button>
					{/each}
				</div>

				<!-- <div class="email-fallback-row">
					<a href="mailto:{STUDIO_EMAIL}" class="social-link nb-interactive">
						{STUDIO_EMAIL}
					</a>
					<button
						type="button"
						class="copy-pill nb-interactive"
						onclick={copyEmail}
					>
						{copied ? 'Copied!' : 'Copy Email'}
					</button>
				</div> -->

				<div class="social-row">
					<a href="https://github.com/catintheegg" target="_blank" rel="noopener noreferrer" class="social-link nb-interactive">GitHub</a>
					<a href="https://t.me/catintheegg" target="_blank" rel="noopener noreferrer" class="social-link nb-interactive">Telegram</a>

					<!-- <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" class="social-link nb-interactive">Instagram</a> -->
				</div>
			</div>

			<div class="contact-right">
				{#if submitted}
					<div class="success-box">
						<span class="nb-badge" style:background-color="var(--yellow)">MAIL CLIENT OPENED</span>
						<h3>Message Ready</h3>
						<p>
							Your email draft to <strong>{STUDIO_EMAIL}</strong> is ready with your selected
							scope (<strong>{selectedScopes.length ? selectedScopes.join(', ') : '[Custom Project]'}</strong>).
						</p>
						<button type="button" class="nb-btn" onclick={resetForm}>Compose Another</button>
					</div>
				{:else}
					<form class="contact-form" onsubmit={handleSubmit}>
						<label class="field">
							<span>Your Name</span>
							<input
								type="text"
								bind:value={name}
								placeholder="e.g. Mochi Tanaka"
								required
							/>
						</label>

						<label class="field">
							<span>Email</span>
							<input
								type="text"
								bind:value={contact}
								placeholder="you@studio.com"
								required
							/>
						</label>

						<label class="field">
							<span>The Brief</span>
							<textarea
								rows="4"
								bind:value={brief}
								placeholder="Tell us what we're hatching together..."
							></textarea>
						</label>

						<button type="submit" class="nb-btn submit-btn">
							Crack &amp; Send →
						</button>
					</form>
				{/if}
			</div>
		</div>

		<div class="footer-bottom">
			<span>© 2026 Cat in the Egg</span>
			<a href="#top" class="back-top">Back to Top ↑</a>
		</div>
	</div>
</footer>

<style>
	.contact-section {
		padding: 5.5rem 1.5rem 2.5rem;
		background-color: var(--cyan);
		background-image: radial-gradient(rgba(20, 20, 20, 0.2) 1.5px, transparent 1.5px);
		background-size: 24px 24px;
	}

	.contact-inner {
		max-width: 1180px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.contact-card {
		padding: 2.5rem;
		background-color: var(--cream);
		display: grid;
		grid-template-columns: 1.05fr 1fr;
		gap: 2.5rem;
	}

	.contact-left {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.1rem;
	}

	.contact-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.2rem, 4.5vw, 3.2rem);
		line-height: 1;
	}

	.contact-copy {
		margin: 0;
		font-size: 1.02rem;
		line-height: 1.55;
		font-weight: 500;
		max-width: 44ch;
	}

	.scope-group {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem;
		margin: 0.25rem 0;
	}

	.scope-tag {
		padding: 0.55rem 0.95rem;
		border-radius: 10px;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.84rem;
		box-shadow: 4px 4px 0px var(--ink);
		transition:
			transform 150ms cubic-bezier(0.22, 1, 0.36, 1),
			background-color 150ms ease,
			box-shadow 150ms ease;
	}

	.scope-tag.is-selected {
		box-shadow: 6px 6px 0px var(--ink);
	}

	.email-fallback-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
		margin-top: auto;
		padding-top: 0.5rem;
	}

	.copy-pill {
		padding: 0.42rem 0.85rem;
		border-radius: 999px;
		background-color: var(--yellow);
		color: var(--ink);
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.78rem;
		box-shadow: 3px 3px 0px var(--ink);
	}

	.social-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}

	.social-link {
		padding: 0.42rem 0.85rem;
		border-radius: 999px;
		background-color: #fff;
		color: var(--ink);
		text-decoration: none;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.78rem;
		box-shadow: 3px 3px 0px var(--ink);
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.field span {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.field input,
	.field textarea {
		width: 100%;
		padding: 0.8rem 1rem;
		font-family: var(--font-body);
		font-size: 0.98rem;
		font-weight: 600;
		color: var(--ink);
		background-color: #fff;
		border: var(--border-ink);
		border-radius: 12px;
		box-shadow: 4px 4px 0px var(--ink);
		outline: none;
		transition:
			transform 120ms ease,
			box-shadow 120ms ease;
	}

	.field input:focus,
	.field textarea:focus {
		transform: translate(-2px, -2px);
		box-shadow: 6px 6px 0px var(--ink);
	}

	.submit-btn {
		align-self: flex-start;
		margin-top: 0.35rem;
		background-color: var(--coral);
		color: var(--cream);
	}

	.submit-btn:hover {
		background-color: var(--yellow);
		color: var(--ink);
	}

	.success-box {
		height: 100%;
		padding: 1.75rem;
		background-color: var(--cyan);
		border: var(--border-ink);
		border-radius: 14px;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		gap: 0.9rem;
	}

	.success-box h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.9rem;
	}

	.success-box p {
		margin: 0;
		line-height: 1.5;
		font-weight: 500;
	}

	.footer-bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 0.75rem;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.8rem;
	}

	.back-top {
		color: var(--ink);
		text-decoration: none;
		padding: 0.35rem 0.75rem;
		background-color: var(--cream);
		border: 2px solid var(--ink);
		border-radius: 999px;
		box-shadow: 3px 3px 0px var(--ink);
	}

	@media (max-width: 860px) {
		.contact-card {
			grid-template-columns: 1fr;
			padding: 1.5rem;
		}
	}
</style>
