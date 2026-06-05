require('dotenv').config();
const{Pool}=require('pg');
const pool=new Pool({host:process.env.DB_HOST||'localhost',port:parseInt(process.env.DB_PORT)||5432,user:process.env.DB_USER||'postgres',password:process.env.DB_PASSWORD,database:process.env.DB_NAME||'concesionario'});
pool.connect((err,client,release)=>{if(err){console.error('❌  Error:',err.message);process.exit(1);}release();console.log('✅  Conectado a PostgreSQL:',process.env.DB_NAME);});
module.exports=pool;