const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

const envPath = path.resolve(process.cwd(), '.env.local');
console.log('Checking .env.local at:', envPath);

if (!fs.existsSync(envPath)) {
    console.error('❌ .env.local file NOT FOUND!');
    process.exit(1);
}

// 1. Parse file directly to verify content distinct from process.env
const fileConfig = dotenv.parse(fs.readFileSync(envPath));
const fileKey = fileConfig.RESEND_API_KEY;

console.log('\n--- Direct File Check ---');
if (!fileKey) {
    console.error('❌ RESEND_API_KEY not found in file content.');
} else {
    console.log(`✅ Key found in file (Length: ${fileKey.length})`);
    console.log(`   Prefix: "${fileKey.substring(0, 3)}..."`);
    console.log(`   Suffix: "...${fileKey.substring(fileKey.length - 3)}"`);

    if (fileKey !== fileKey.trim()) {
        console.error('❌ WARNING: Key in file has extra spaces! Check start or end of line.');
        console.log(`   Quoted length: '${fileKey}'.length = ${fileKey.length}`);
    } else {
        console.log('✅ No leading/trailing spaces detected in file.');
    }

    if (!fileKey.startsWith('re_')) {
        console.warn('⚠️ WARNING: Key does not start with "re_". Most Resend keys do.');
    }
}

// 2. Check process.env loading
require('dotenv').config({ path: envPath });
const processKey = process.env.RESEND_API_KEY;

console.log('\n--- Process Env Check ---');
if (processKey === fileKey) {
    console.log('✅ process.env matches file content.');
} else {
    console.error('❌ process.env loaded a DIFFERENT value! (Check other .env files or system vars)');
    console.log(`   Process Key Length: ${processKey ? processKey.length : 'undefined'}`);
}
