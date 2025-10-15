const JSONServer = require('json-server'); 

const rBuilderServer = JSONServer.create(); 

const middleware = JSONServer.defaults(); 

const router = JSONServer.router("db.json"); 

const PORT = 3000 || process.env.PORT; 

rBuilderServer.use(middleware); 

rBuilderServer.use(router); 

rBuilderServer.listen(PORT, () => {
    console.log(`Resume Builder started at PORT number ${PORT}`);
})