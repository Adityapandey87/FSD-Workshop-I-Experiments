// Experiment 2: File CRUD Operations Using the Node.js fs Module
const fs = require('fs').promises;
const path = require('path');


const filePath = path.join(__dirname, 'notes.txt');

async function performFileCRUD() {
    
    try {
        
        await fs.writeFile(filePath, 'FSD Workshop-I\n', 'utf8');
        console.log('File created.');

        
        const initialContent = await fs.readFile(filePath, 'utf8');
        console.log('Original content:');
        console.log(initialContent.trim());

        
        await fs.appendFile(filePath, 'Learning Node.js file system module.\n', 'utf8');

        
        const updatedContent = await fs.readFile(filePath, 'utf8');
        console.log('Updated content:');
        console.log(updatedContent.trim());

        
        await fs.unlink(filePath);
        console.log('File deleted.');

    } catch (error) {
        console.error('Error during file operation:', error.message);
    }
}

performFileCRUD();
