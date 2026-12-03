// Host details of the legal notice, read at build time from the environment so that they
// never enter the public repository (repository variables in .github/workflows/deploy.yml).
export const HOST_VARIABLES = {
  name: 'LEGAL_HOST_NAME',
  address: 'LEGAL_HOST_ADDRESS',
  phone: 'LEGAL_HOST_PHONE',
}

/** @returns {{ name: string, address: string, phone: string }} */
export function legalHostFromEnv(env = process.env) {
  return {
    name: env[HOST_VARIABLES.name]?.trim() ?? '',
    address: env[HOST_VARIABLES.address]?.trim() ?? '',
    phone: env[HOST_VARIABLES.phone]?.trim() ?? '',
  }
}

/** @returns {string[]} the variables of the empty details */
export function missingHostVariables(host) {
  return Object.entries(HOST_VARIABLES)
    .filter(([field]) => host[field] === '')
    .map(([, variable]) => variable)
}
