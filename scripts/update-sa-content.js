import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

// Files to update (excluding index.html, about-us/index.htm, staffing/index.htm, wp-json/index.htm)
const targetFiles = [
  'cleaning/index.htm',
  'contact-us/index.htm',
  'cookies-policy/index.htm',
  'domiciliary-care/index.htm',
  'downloads/index.htm',
  'get-started/index.htm',
  'holiday-care/index.htm',
  'hospital-to-home/index.htm',
  'index.htm',
  'jobs/index.htm',
  'join-us/index.htm',
  'live-in-care/index.htm',
  'login-4/index.htm',
  'night-care/index.htm',
  'our-carers/index.htm',
  'palliative-care/index.htm',
  'password-reset/index.htm',
  'personal-care/index.htm',
  'register/index.htm',
  'respite-care/index.htm',
  'social-companionship/index.htm',
  'specialist-care/index.htm',
  'work-for-us/index.htm',
];

// All replacements to apply
const replacements = [
  // Language attribute
  ['lang="en-GB"', 'lang="en-ZA"'],
  
  // Logo/header title
  ['Flexy Care - Healthcare Agency in Stroud, Gloucestershire', 'Flexy Care - Healthcare Agency in Johannesburg, Gauteng'],
  
  // Meta title variations
  ['Healthcare Agency in Stroud, Gloucestershire', 'Healthcare Agency in Johannesburg, Gauteng'],
  
  // Footer address block
  ['17 George Street', '7 Keyes Avenue'],
  ['Stroud</span><br><span style="font-size: 120%;"> Gloucestershire</span><br><span style="font-size: 120%;"> GL5 3DP', 'Rosebank</span><br><span style="font-size: 120%;"> Johannesburg</span><br><span style="font-size: 120%;"> 2196'],
  
  // Footer phone/email block  
  ['0145 329 7197 | 0794 808 8553 </span><br><span style="font-size: 120%;"> info@flexycare.co.uk</span><br><span style="font-size: 120%;"> recruitment@flexycare.co.uk', 
   '011 012 3456 | 082 345 6789 </span><br><span style="font-size: 120%;"> info@flexycare.co.za</span><br><span style="font-size: 120%;"> recruitment@flexycare.co.za'],
  
  // Company registration
  ['Registered in England &amp; Wales, Company Reg : 11146311.', 'Registered in South Africa, Company Reg : 2017/123456/07.'],
  ['Registered in England & Wales, Company Reg : 11146311.', 'Registered in South Africa, Company Reg : 2017/123456/07.'],
  
  // Email addresses (various patterns)
  ['mailto:info@flexycare.co.uk', 'mailto:info@flexycare.co.za'],
  ['info@flexycare.co.uk', 'info@flexycare.co.za'],
  ['recruitment@flexycare.co.uk', 'recruitment@flexycare.co.za'],
  
  // Phone numbers
  ['0145 376 4922', '011 012 3456'],
  ['0145 329 7197', '011 012 3456'],
  ['0794 808 8553', '082 345 6789'],
  ['01onal 453 764 922', '011 012 3456'],
  ['tel:01onal4537649220', 'tel:0110123456'],
  ['tel:01453297197', 'tel:0110123456'],
  ['tel:07948088553', 'tel:0823456789'],
  
  // UK references in body text
  ['in the UK or abroad', 'in South Africa or abroad'],
  ['across the UK', 'across South Africa'],
  ['in the UK', 'in South Africa'],
  ['the UK', 'South Africa'],
  ['United Kingdom', 'South Africa'],
  
  // Location references
  ['Stroud, Gloucestershire', 'Johannesburg, Gauteng'],
  ['Stroud and Gloucestershire', 'Johannesburg and Gauteng'],
  ['Stroud', 'Johannesburg'],
  ['Gloucestershire', 'Gauteng'],
  ['GL5 3DP', '2196'],
  
  // CQC (UK Care Quality Commission) -> SA equivalent  
  ['CQC', 'HPCSA'],
  ['Care Quality Commission', 'Health Professions Council of South Africa'],
  
  // NHS references
  ['NHS', 'public healthcare'],
  
  // England & Wales references
  ['England &amp; Wales', 'South Africa'],
  ['England and Wales', 'South Africa'],
  ['England', 'South Africa'],
];

const rootDir = join(process.cwd());
let totalChanges = 0;

for (const filePath of targetFiles) {
  const fullPath = join(rootDir, filePath);
  try {
    let content = readFileSync(fullPath, 'utf8');
    let fileChanges = 0;
    
    for (const [oldStr, newStr] of replacements) {
      if (content.includes(oldStr)) {
        const count = content.split(oldStr).length - 1;
        content = content.split(oldStr).join(newStr);
        fileChanges += count;
      }
    }
    
    if (fileChanges > 0) {
      writeFileSync(fullPath, content, 'utf8');
      console.log(`Updated ${filePath}: ${fileChanges} replacements`);
      totalChanges += fileChanges;
    } else {
      console.log(`No changes needed: ${filePath}`);
    }
  } catch (err) {
    console.error(`Error processing ${filePath}: ${err.message}`);
  }
}

console.log(`\nTotal: ${totalChanges} replacements across ${targetFiles.length} files`);
