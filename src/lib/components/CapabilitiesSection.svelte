<script lang="ts">
  import authorsData from "../data/authors.json";

  interface AuthorLink {
    label: string;
    url: string;
  }

  interface Author {
    id: string;
    name: string;
    role: string;
    bio: string;
    avatarStyle: {
      bg: string;
      earTilt: number;
      accessory: "glasses" | "headphones" | "beret";
    };
    links: AuthorLink[];
  }

  const TEAM_CATS = authorsData as Author[];
  const TOOLS = [
    "Figma",
    "Photoshop",
    "Illustrator",
    "SvelteKit",
    "Next.js",
    "GSAP",
    "Three.js",
    "more...",
  ];
</script>

<section
  id="capabilities"
  class="capabilities-section"
  aria-label="Capabilities and Studio Info"
>
  <div class="cap-inner">
    <!-- Capabilities: What We Hatch -->
    <div class="cap-header">
      <span class="nb-badge" style:background-color="var(--yellow)">
        03 // CAPABILITIES
      </span>
      <h2 class="cap-title">What We Hatch</h2>
    </div>

    <div class="bento-grid">
      <!-- Card 1: Cream -->
      <article
        class="bento-card bento-wide nb-card"
        style:background-color="var(--cream)"
      >
        <div class="bento-top">
          <span class="bento-num">01</span>
          <span class="nb-badge" style:background-color="var(--cyan)">
            CREATIVITY FIRST
          </span>
        </div>
        <h3>Random Ideas, Fun Projects</h3>
        <p>
          Everything starts with a weird spark or a 2 AM "what if?" sketch. We
          love chasing random ideas and turning them into playful, unexpected
          projects that actually make people smile.
        </p>
        <ul class="bento-list">
          <li>Playful Concepts & Weird Sparks</li>
          <li>Experimental Side-Quests</li>
          <li>Originality Over Templates</li>
        </ul>
      </article>

      <!-- Card 2: Cyan -->
      <article class="bento-card nb-card" style:background-color="var(--cyan)">
        <div class="bento-top">
          <span class="bento-num">02</span>
          <span class="nb-badge" style:background-color="var(--yellow)">
            DESIGN
          </span>
        </div>
        <h3>Graphic Design</h3>
        <p>
          Visual storytelling across every medium—from brand identities and
          characters to posters, layouts, and anything that needs a bold look.
        </p>
        <ul class="bento-list">
          <li>Branding, Logos & Mascots</li>
          <li>Posters, Illustration & Print</li>
          <li>Visual Direction Across All Fields</li>
        </ul>
      </article>

      <!-- Card 3: Cyan -->
      <article class="bento-card nb-card" style:background-color="var(--cyan)">
        <div class="bento-top">
          <span class="bento-num">03</span>
          <span
            class="nb-badge"
            style:background-color="var(--coral); color: var(--cream)"
          >
            CODE & WEB
          </span>
        </div>
        <h3>Creative Coding</h3>
        <p>
          Building expressive things with code—especially on the web.
          Interactive sites, lively motion, and playful digital toys that refuse
          to sit still.
        </p>
        <ul class="bento-list">
          <li>Interactive Web Experiences</li>
          <li>Playful Motion & Micro-Interactions</li>
          <li>Creative Code Experiments</li>
        </ul>
      </article>

      <article
        class="bento-card bento-wide nb-card"
        style:background-color="var(--cream)"
      >
        <div class="bento-top">
          <span class="bento-num">04</span>
          <span class="nb-badge" style:background-color="var(--yellow)">
            STUDIO ETHOS
          </span>
        </div>
        <h3>Art + Code Under One Shell</h3>
        <p>
          Creativity always calls the shots here. Whether it starts as a doodle
          on paper or a line of web code, design and engineering live together
          under one roof to hatch something genuinely fun.
        </p>
        <ul class="bento-list">
          <li>Sketch-to-Screen Creative Flow</li>
          <li>Built for Curiosity & Play</li>
        </ul>
      </article>
    </div>

    <!-- Studio Info: Inside the Egg -->
    <div class="inside-egg nb-card">
      <div class="inside-head">
        <span class="nb-badge" style:background-color="var(--cyan)">
          INSIDE THE EGG
        </span>
        <h3>Meet the Studio Cats &amp; Daily Toolkit</h3>
      </div>

      <div class="team-strip">
        {#each TEAM_CATS as cat (cat.id)}
          <article class="cat-profile">
            <div class="cat-top">
              <div
                class="cat-avatar"
                style:background-color={cat.avatarStyle.bg}
              >
                <svg
                  viewBox="0 0 100 100"
                  width="76"
                  height="76"
                  fill="none"
                  aria-hidden="true"
                >
                  <g transform="rotate({cat.avatarStyle.earTilt} 50 50)">
                    <path
                      d="M25 44 L30 22 L42 35 Q50 32 58 35 L70 22 L75 44"
                      stroke="#141414"
                      stroke-width="4.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      fill="#FFF8E7"
                    />
                    <path
                      d="M22 46 C12 48, 12 68, 24 70 L76 70 C88 68, 88 48, 78 46"
                      stroke="#141414"
                      stroke-width="4.5"
                      stroke-linecap="round"
                      fill="#FFF8E7"
                    />
                    <line
                      x1="34"
                      y1="56"
                      x2="66"
                      y2="56"
                      stroke="#141414"
                      stroke-width="4"
                      stroke-linecap="round"
                    />
                    <circle cx="28" cy="56" r="2.8" fill="#141414" />
                    <circle cx="72" cy="56" r="2.8" fill="#141414" />

                    {#if cat.avatarStyle.accessory === "glasses"}
                      <rect
                        x="21"
                        y="49"
                        width="14"
                        height="12"
                        rx="3"
                        stroke="#141414"
                        stroke-width="2.5"
                      />
                      <rect
                        x="65"
                        y="49"
                        width="14"
                        height="12"
                        rx="3"
                        stroke="#141414"
                        stroke-width="2.5"
                      />
                      <line
                        x1="35"
                        y1="54"
                        x2="65"
                        y2="54"
                        stroke="#141414"
                        stroke-width="2"
                      />
                    {:else if cat.avatarStyle.accessory === "headphones"}
                      <path
                        d="M18 52 C18 22, 82 22, 82 52"
                        stroke="#141414"
                        stroke-width="3.5"
                        stroke-linecap="round"
                      />
                      <rect
                        x="13"
                        y="48"
                        width="7"
                        height="14"
                        rx="3"
                        fill="#FF5E5B"
                        stroke="#141414"
                        stroke-width="2"
                      />
                      <rect
                        x="80"
                        y="48"
                        width="7"
                        height="14"
                        rx="3"
                        fill="#FF5E5B"
                        stroke="#141414"
                        stroke-width="2"
                      />
                    {:else}
                      <ellipse
                        cx="52"
                        cy="28"
                        rx="18"
                        ry="6"
                        fill="#FFE600"
                        stroke="#141414"
                        stroke-width="2.5"
                        transform="rotate(-10 52 28)"
                      />
                    {/if}
                  </g>
                </svg>
              </div>
              <div class="cat-meta">
                <strong>{cat.name}</strong>
                <span>{cat.role}</span>
              </div>
            </div>

            <p class="cat-bio">{cat.bio}</p>

            <div class="cat-links">
              {#each cat.links as link}
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="author-link nb-interactive"
                >
                  {link.label} ↗
                </a>
              {/each}
            </div>
          </article>
        {/each}
      </div>

      <div class="stack-strip" aria-label="Studio Toolkit">
        <span class="stack-label">TOOLKIT //</span>
        {#each TOOLS as tool}
          <span class="stack-badge nb-interactive">{tool}</span>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .capabilities-section {
    padding: 5.5rem 1.5rem;
    background-color: var(--cream);
    border-bottom: var(--border-ink);
  }

  .cap-inner {
    max-width: 1180px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 2.75rem;
  }

  .cap-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .cap-title {
    margin: 0;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: clamp(2.4rem, 5vw, 3.6rem);
    line-height: 1;
  }

  .bento-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }

  .bento-card {
    padding: 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .bento-wide {
    grid-column: span 2;
  }

  .bento-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .bento-num {
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 1.1rem;
  }

  .bento-card h3 {
    margin: 0;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.65rem;
  }

  .bento-card p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.55;
    font-weight: 500;
  }

  .bento-list {
    margin: 0.25rem 0 0;
    padding-left: 1.2rem;
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 700;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .inside-egg {
    padding: 2rem;
    background-color: var(--cream);
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .inside-head {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.6rem;
  }

  .inside-head h3 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.75rem;
    font-weight: 700;
  }

  .team-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.25rem;
  }

  .cat-profile {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    padding: 1.1rem;
    border: var(--border-ink);
    border-radius: 14px;
    background-color: #fff;
    box-shadow: 4px 4px 0px var(--ink);
  }

  .cat-top {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .cat-avatar {
    width: 78px;
    height: 78px;
    flex-shrink: 0;
    border: 2.5px solid var(--ink);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cat-meta {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .cat-meta strong {
    font-family: var(--font-display);
    font-size: 1.25rem;
  }

  .cat-meta span {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 700;
    color: #444;
  }

  .cat-bio {
    margin: 0;
    font-size: 0.92rem;
    line-height: 1.45;
    color: var(--ink);
  }

  .cat-links {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .author-link {
    padding: 0.32rem 0.75rem;
    border-radius: 999px;
    background-color: var(--cream);
    color: var(--ink);
    text-decoration: none;
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 0.75rem;
    box-shadow: 3px 3px 0px var(--ink);
  }

  .author-link:hover {
    background-color: var(--yellow);
  }

  .stack-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.65rem;
    padding-top: 0.5rem;
    border-top: 2px dashed rgba(20, 20, 20, 0.25);
  }

  .stack-label {
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 0.82rem;
    margin-right: 0.25rem;
  }

  .stack-badge {
    padding: 0.4rem 0.9rem;
    border-radius: 999px;
    background-color: var(--yellow);
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 0.82rem;
    box-shadow: 3px 3px 0px var(--ink);
  }

  @media (max-width: 860px) {
    .bento-grid {
      grid-template-columns: 1fr;
    }

    .bento-wide {
      grid-column: span 1;
    }
  }
</style>
