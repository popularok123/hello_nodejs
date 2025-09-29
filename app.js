
// const postgres = require('postgres')


// const url = "postgresql://postgres:123456@localhost:5432/postgres"

// const sql = postgres(url, { ssl: 'require' });

// async function getData() {
//   const data = await sql`select * from users`;
//   console.log(data);
// }

// async function Get() {

//      try {
//     const result = await sql.begin((sql) => [
//      getData()
//     ]);

//     return Response.json({ message: 'Database seeded successfully' });
//   } catch (error) {
//     return Response.json({ error }, { status: 500 });
//   }
// }

// Get();


// var msg = "Hello World";
// console.log(msg);

// const createClient = require('@supabase/supabase-js');

import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv' 
dotenv.config()


const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
console.log(supabaseUrl);


const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_OR_ANON_KEY;
console.log(supabaseKey);

const supabase =  createClient(supabaseUrl, supabaseKey);
const {data, error} = await supabase.from('instruments').select('*');
console.log(JSON.stringify(data, null, 2));


