// module.exports = {
//     transpileDependencies: ['vuetify'],
//     devServer: {
//         port: 8085,
//         proxy: 'http://40.82.191.98:8085',
//         allowedHosts: 'all',
//         headers: {
//             "Access-Control-Allow-Origin": "*",
//             "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
//             "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization"
//         }
//     }
// }



module.exports = {
    transpileDependencies: ['vuetify'],
    devServer: {
        port: 8081,
        proxy: {
            '^/api': {
                target: process.env.VUE_APP_BACKEND_API_URL,
                changeOrigin: true,
                logLevel: 'debug',
            },
        },
        allowedHosts: 'all',
    },
};