/** @type {import('next').NextConfig} */
const path = require('path')

const nextConfig = {
    sassOptions: {
        includePaths: [path.join(__dirname, '/src/styles')],
    },
    // Anciennes pages, devenues des sections de la one page
    async redirects() {
        return ['about', 'projects', 'contact'].map((section) => ({
            source: `/${section}`,
            destination: `/#${section}`,
            permanent: true,
        }))
    },
}

module.exports = nextConfig
