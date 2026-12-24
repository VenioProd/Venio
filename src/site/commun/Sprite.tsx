/** Dessins du site public, déclarés une fois et réutilisés par <Icone>. */
const Sprite = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <symbol id="as-v" viewBox="0 0 24 24">
      <path d="M3 4.5h4.2L12 15.2 16.8 4.5H21L13.6 20h-3.2z" fill="currentColor" />
    </symbol>
    <symbol id="as-plus" viewBox="0 0 20 20">
      <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </symbol>
    <symbol id="as-coche" viewBox="0 0 16 16">
      <path
        d="m3.5 8.4 3 3 6-6.6"
        stroke="currentColor"
        strokeWidth="1.9"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </symbol>
    <symbol id="as-loupe" viewBox="0 0 16 16">
      <path
        d="M7 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm3.3 7.8 3.2 3.2"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </symbol>
    <symbol id="as-fleche" viewBox="0 0 20 20">
      <path
        d="M4 10h12m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </symbol>
    <symbol id="as-externe" viewBox="0 0 20 20">
      <path
        d="M6.5 13.5 14 6M8 6h6v6"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </symbol>
    <symbol id="as-i-clients" viewBox="0 0 20 20">
      <path
        d="M10 10a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Zm-6.5 7c.5-3.2 3-5 6.5-5s6 1.8 6.5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </symbol>
    <symbol id="as-i-dossiers" viewBox="0 0 20 20">
      <path
        d="M2.8 5.5c0-.8.6-1.4 1.4-1.4h3.3l1.9 2.1h6.4c.8 0 1.4.6 1.4 1.4v7.2c0 .8-.6 1.4-1.4 1.4H4.2c-.8 0-1.4-.6-1.4-1.4z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
    </symbol>
    <symbol id="as-i-planning" viewBox="0 0 20 20">
      <path
        d="M3 5.8c0-.8.6-1.4 1.4-1.4h11.2c.8 0 1.4.6 1.4 1.4v9.6c0 .8-.6 1.4-1.4 1.4H4.4c-.8 0-1.4-.6-1.4-1.4zM3 8.5h14M6.8 2.8v3M13.2 2.8v3"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </symbol>
    <symbol id="as-i-paiements" viewBox="0 0 20 20">
      <path
        d="M2.5 6.2c0-.8.6-1.4 1.4-1.4h12.2c.8 0 1.4.6 1.4 1.4v7.6c0 .8-.6 1.4-1.4 1.4H3.9c-.8 0-1.4-.6-1.4-1.4zM2.5 8.5h15"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
    </symbol>
    <symbol id="as-biblio" viewBox="0 0 200 150">
      <path fill="#15181f" d="M14 8h172v134H14z" />
      <path
        fill="#fff"
        d="M20 14h50v38H20zM76 14h72v22H76zM154 14h26v60h-26zM76 42h72v32H76zM20 58h50v42H20zM76 80h40v56H76zM122 80h58v24h-58zM122 110h58v26h-58zM20 106h50v30H20z"
      />
      <path fill="#1f4bff" d="M26 26h6v26h-6zM80 54h7v20h-7zM128 86h20v18h-20z" />
      <path
        fill="#c9cdd6"
        d="M33 22h7v30h-7zM41 28h5v24h-5zM47 20h8v32h-8zM88 50h6v24h-6zM95 56h9v18h-9zM126 58h18v16h-18zM158 48h7v26h-7zM166 42h6v32h-6zM26 74h8v26h-8zM35 70h6v30h-6zM42 78h10v22H42zM82 100h28v36H82zM150 94h24v10h-24zM126 122h9v14h-9zM136 118h6v18h-6zM26 116h38v20H26z"
      />
      <path fill="#15181f" d="M100 20h30v16h-30zM56 84h8v16h-8zM144 124h30v12h-30z" />
    </symbol>
    <symbol id="as-table" viewBox="0 0 200 150">
      <path fill="#15181f" d="M18 52h164v12H18zM30 64h10v66H30zM160 64h10v66h-10z" />
      <path fill="#c9cdd6" d="M40 64h120v14H40z" />
      <path fill="#1f4bff" d="M92 30h16v22H92z" />
    </symbol>
    <symbol id="as-tabouret" viewBox="0 0 200 150">
      <path fill="#15181f" d="M58 44h84v12H58z" />
      <path fill="#c9cdd6" d="m68 56 8 0-12 78h-9zM124 56h8l13 78h-9z" />
      <path fill="#1f4bff" d="M66 98h68v7H66z" />
    </symbol>
    <symbol id="as-banc" viewBox="0 0 200 150">
      <path fill="#15181f" d="M16 72h168v14H16z" />
      <path fill="#c9cdd6" d="M30 86h12v40H30zM158 86h12v40h-12zM94 86h12v40H94z" />
      <path fill="#1f4bff" d="M16 60h56v12H16z" />
    </symbol>
  </svg>
)

export default Sprite
