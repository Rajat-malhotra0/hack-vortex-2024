const Assignment = require('../Models/Assignment');
const Room = require('../Models/Room');
const puppeteer = require('puppeteer');
const axios = require('axios');
const fs = require('fs');

const languageIdMap = {
    javascript: 62,  // JavaScript
    python: 71,      // Python 3
    c: 50,           // C
    cpp: 52,         // C++
    java: 62,        // Java
    ruby: 72,        // Ruby
    go: 60,          // Go
    rust: 73,        // Rust
    php: 68,         // PHP
    swift: 83,       // Swift
    // Add more languages as needed
};


const compile = async (req, res) => {
    const API_URL = process.env.JUDGE0_API_URL_BATCH;
    const API_KEY = process.env.JUDGE0_API_KEY;
    const { files } = req.body;

    const submissions = files.map(file => ({
        language_id: languageIdMap[file.language],
        source_code: file.code
    }));

    try {
        const options = {
            method: 'POST',
            url: API_URL,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${API_KEY}`
            },
            data: { submissions }
        };

        const { data } = await axios.request(options);
        const tokens = data.map(item => item.token).join(',');

        const submissionResults = await checkBatchSubmissionStatus(tokens);

        const resultsForPdf = submissionResults.submissions.map((item, index) => ({
            source_code: files[index].code,
            output: item.stdout || 'No Output',
            execution_time: item.time,
            memory: item.memory,
            status: item.status.description
        }));

        const pdfBuffer = await generatePDF(resultsForPdf);
        
        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename="assignment_results.pdf"',
            'Content-Length': pdfBuffer.length // Ensure Content-Length is set
        });
        res.send(pdfBuffer);
    } catch (error) {
        console.error('Error compiling code:', error);
        res.status(500).json({
            message: 'Error in code compilation',
            error: error.message
        });
    }
};


const runSingleCode = async (req, res) => {
    const { code, language } = req.body;

    const languageIdMap = {
        javascript: 62,  // JavaScript
        python: 71,      // Python 3
        c: 50,           // C
        cpp: 52,         // C++
        java: 62,        // Java
        ruby: 72,        // Ruby
        go: 60,          // Go
        rust: 73,        // Rust
        php: 68,         // PHP
        swift: 83,       // Swift
        // Add more languages as needed
    };
    

    // Check for supported languages
    if (!languageIdMap[language]) {
        return res.status(400).json({ message: 'Unsupported language' });
    }

    // Prepare the submission object
    const submission = {
        language_id: languageIdMap[language],
        source_code: code,
    };

    try {
        // Create the submission
        const createSubmissionOptions = {
            method: 'POST',
            url: process.env.JUDGE0_API_URL_SINGLE,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${process.env.JUDGE0_API_KEY}`,
            },
            data: submission,
        };

        const { data } = await axios.request(createSubmissionOptions);

        // Check if the token was returned
        if (!data.token) {
            return res.status(400).json({ message: 'Submission token not received' });
        }

        const token = data.token;

        // Check the submission status
        const submissionResult = await checkSubmissionStatus(token);

        // Respond with the result
        res.status(200).json({
            output: submissionResult.stdout || 'No Output',
            execution_time: submissionResult.time,
            memory: submissionResult.memory,
            status: submissionResult.status.description,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error in code execution',
            error: error.message,
        });
    }
};


const checkSubmissionStatus = async (token) => {
    const API_URL = `${process.env.JUDGE0_API_URL_SINGLE}/${token}`;
    const API_KEY = process.env.JUDGE0_API_KEY;
    
    try {
        let result = {};
        let isInQueue = true;

        // Loop until the submission is not in queue
        while (isInQueue) {
            await new Promise(resolve => setTimeout(resolve, 2000));

            const statusOptions = {
                method: 'GET',
                url: API_URL,
                headers: {
                    Accept: 'application/json',
                    Authorization: `Bearer ${API_KEY}`,
                }
            };

            // Get the response for the submission
            const response = await axios.request(statusOptions);
            result = response.data;

            // Check if the submission is still in queue
            isInQueue = result.status.id === 1; // ID 1 means "In Queue"
        }

        return result;
    } catch (error) {
        console.error('Error checking submission status:', error);
        throw error; // Re-throw to be handled by calling function
    }
};


const checkBatchSubmissionStatus = async (tokens) => {
    const API_URL = process.env.JUDGE0_API_URL_BATCH;
    const API_KEY = process.env.JUDGE0_API_KEY;

    let results = [];
    let allInQueue = true;

    while (allInQueue) {
        // Wait for a while before polling again
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Fetch status of the entire batch
        const statusOptions = {
            method: 'GET',
            url: API_URL,
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${API_KEY}`,
                tokens: tokens
            }
        };

        const response = await axios.request(statusOptions);
        results = response.data;

        allInQueue = results.submissions.some(item => item.status.id === 1); // ID 1 means "In Queue"
    }

    return results;
};

const generatePDF = async (resultsForPdf) => {
    const browser = await puppeteer.launch({
        timeout: 60000,
        headless: true,
        timeout: 0
    });

    const page = await browser.newPage();

    const content = `
        <html>
            <head>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        margin: 20px;
                    }
                    h1 {
                        text-align: center;
                    }
                    h2 {
                        margin-top: 20px;
                    }
                    pre {
                        background-color: #f2f2f2;
                        padding: 10px;
                        border-radius: 5px;
                        overflow-x: auto;
                    }
                    hr {
                        margin: 20px 0;
                    }
                </style>
            </head>
            <body>
                <h1>Code Submission Results</h1>
                ${resultsForPdf.map((result, index) => `
                    <h2>Submission ${index + 1}:</h2>
                    <h3>Status: ${result.status}</h3>
                    <h4>Execution Time: ${result.execution_time || 'N/A'}</h4>
                    <h4>Memory: ${result.memory || 'N/A'}</h4>
                    <h2>Source Code:</h2>
                    <pre>${result.source_code}</pre>
                    <h2>Output:</h2>
                    <pre>${result.output || 'No Output'}</pre>
                    <hr>
                `).join('')}
            </body>
        </html>
    `;

    await page.setContent(content, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
            top: '20px',
            right: '20px',
            bottom: '20px',
            left: '20px'
        }
    });

    await browser.close();
    return pdfBuffer;
};


const submitAssignment = async (req, res) => {
    const { roomId, questions } = req.body;
    const studentId = req.user.id;

    try {
        const room = await Room.findById(roomId);
        if (!room) return res.status(404).json({ error: 'Room not found' });

        const newAssignment = new Assignment({
            studentId,
            roomId,
            questions,
            submittedAt: new Date()
        });

        await newAssignment.save();
        res.status(201).json({ message: 'Assignment submitted successfully', assignment: newAssignment });
    } catch (error) {
        res.status(500).json({ error: 'Error submitting assignment' });
    }
};

module.exports = {
    submitAssignment,
    runSingleCode,
    compile
};