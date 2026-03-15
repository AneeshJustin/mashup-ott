import axios from 'axios';

const runTest = async () => {
    try {
        console.log("Testing Movie Creation...");
        const res = await axios.post('http://localhost:5000/api/movies/addMovie');
        console.log("Movie Creation Success:", JSON.stringify(res.data, null, 2));
        process.exit(0);
    } catch (error) {
        console.error("Test Failed:", error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
        process.exit(1);
    }
};

runTest();
