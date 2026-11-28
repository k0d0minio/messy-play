import nextVitals from "eslint-config-next/core-web-vitals"

// .icm/_system/ belongs to the BAXTER blueprint: it is checked there, not here.
const config = [
  ...nextVitals,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", ".icm/**"] },
]

export default config
