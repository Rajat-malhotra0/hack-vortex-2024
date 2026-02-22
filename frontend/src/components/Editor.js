import React, { useState, useRef, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import assignmentService from '../services/assignmentService';
import fileService from '../services/fileService';

const MonacoEditor = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const [tabs, setTabs] = useState([
    { id: 1, name: 'main.js', language: 'javascript', code: '// Welcome to CodeAssignment\nconsole.log("Hello, World!");' },
  ]);
  const [activeTabId, setActiveTabId] = useState(1);
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showFileModal, setShowFileModal] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const activeTab = tabs.find((tab) => tab.id === activeTabId);

  const handleTabSwitch = (id) => {
    setActiveTabId(id);
    setOutput('');
    setError(null);
  };

  const handleCodeChange = useCallback((newCode) => {
    setTabs((prevTabs) =>
      prevTabs.map((tab) =>
        tab.id === activeTabId ? { ...tab, code: newCode } : tab
      )
    );
  }, [activeTabId]);

  const handleLanguageChange = (newLanguage) => {
    setTabs((prevTabs) =>
      prevTabs.map((tab) => {
        if (tab.id === activeTabId) {
          const nameParts = tab.name.split('.');
          const baseName = nameParts.length > 1 ? nameParts.slice(0, -1).join('.') : tab.name;
          const newExtension = getExtension(newLanguage);
          return { ...tab, language: newLanguage, name: `${baseName}.${newExtension}` };
        }
        return tab;
      })
    );
  };

  const handleCompile = async () => {
    setIsLoading(true);
    setOutput('');
    setError(null);

    try {
      const response = await assignmentService.runCode(activeTab.code, activeTab.language);
      setOutput(response.data.output || 'No output');
    } catch (err) {
      setError(err.response?.data?.message || 'Error compiling code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAssignment = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await assignmentService.compileAssignment(
        tabs.map((tab) => ({ language: tab.language, code: tab.code }))
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'assignment.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating PDF.');
    } finally {
      setIsLoading(false);
    }
  };

  const getExtension = (language) => {
    const extensions = {
      javascript: 'js', python: 'py', java: 'java', c: 'c', cpp: 'cpp',
      ruby: 'rb', go: 'go', rust: 'rs', php: 'php', swift: 'swift',
      html: 'html', css: 'css',
    };
    return extensions[language] || 'txt';
  };

  const addTab = (name = null, language = 'javascript', code = '// Start coding here') => {
    const newTabId = tabs.length > 0 ? Math.max(...tabs.map((t) => t.id)) + 1 : 1;
    setTabs([
      ...tabs,
      {
        id: newTabId,
        name: name || `file${newTabId}.${getExtension(language)}`,
        language,
        code,
      },
    ]);
    setActiveTabId(newTabId);
  };

  const removeTab = (e, tabId) => {
    e.stopPropagation();
    if (tabs.length <= 1) {
      setError('Cannot remove the last tab.');
      return;
    }
    const newTabs = tabs.filter((tab) => tab.id !== tabId);
    setTabs(newTabs);
    if (activeTabId === tabId) {
      setActiveTabId(newTabs[0].id);
    }
  };

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;

    setIsUploading(true);
    try {
      const response = await fileService.uploadFiles(files);
      if (response.data.success) {
        setUploadedFiles((prev) => [...prev, ...response.data.files]);
        const codeFile = response.data.files.find((f) => fileService.isValidCodeFile(f.originalName));
        if (codeFile) loadFileIntoEditor(codeFile);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const loadFileIntoEditor = async (fileInfo) => {
    try {
      const response = await fileService.readFile(fileInfo.filename);
      if (response.data.success) {
        addTab(fileInfo.originalName, response.data.language, response.data.content);
        setShowFileModal(false);
      }
    } catch (err) {
      setError('Error reading file.');
    }
  };

  const handleOpenFileModal = async () => {
    setShowFileModal(true);
    try {
      const response = await fileService.listFiles();
      if (response.data.success) setUploadedFiles(response.data.files);
    } catch (err) {
      setUploadedFiles([]);
    }
  };

  const downloadCurrentTab = () => {
    if (!activeTab) return;
    const blob = new Blob([activeTab.code], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeTab.name;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="theme-page">
      <header className="theme-nav-wrap">
        <nav className="theme-nav theme-shell">
          <Link to="/" className="theme-brand">&lt;CodeAssignment /&gt;</Link>
          <div className="theme-nav-links">
            <span className="theme-pill">{user?.name}</span>
            <button type="button" className="theme-btn theme-btn-danger" onClick={() => { logout(); navigate('/'); }}>
              Logout
            </button>
          </div>
        </nav>
      </header>

      <main className="theme-shell editor-layout">
        <div className="editor-toolbar">
          <div className="editor-btn-row">
            <button onClick={() => addTab()} className="theme-btn theme-btn-secondary" type="button">New File</button>
            <button onClick={handleOpenFileModal} className="theme-btn theme-btn-secondary" type="button">Open</button>
            <button onClick={downloadCurrentTab} className="theme-btn theme-btn-secondary" type="button">Save</button>
          </div>

          <div className="editor-btn-row">
            <select
              value={activeTab?.language || 'javascript'}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="theme-select"
              style={{ width: '180px' }}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="c">C</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="ruby">Ruby</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
              <option value="php">PHP</option>
              <option value="swift">Swift</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
            </select>
            <button onClick={handleCompile} disabled={isLoading} className="theme-btn theme-btn-primary" type="button">
              {isLoading ? 'Running...' : 'Run'}
            </button>
            <button onClick={handleCreateAssignment} disabled={isLoading} className="theme-btn theme-btn-secondary" type="button">
              Export PDF
            </button>
          </div>
        </div>

        {error && <div className="theme-alert theme-alert-danger" style={{ marginBottom: '0.75rem' }}>{error}</div>}

        <div className="editor-tab-row">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => handleTabSwitch(tab.id)}
              className={`editor-tab ${activeTabId === tab.id ? 'active' : ''}`}
            >
              <span>{tab.name}</span>
              <button onClick={(e) => removeTab(e, tab.id)} type="button" className="theme-text-link">x</button>
            </div>
          ))}
        </div>

        <div className="editor-grid">
          <div className="editor-panel" style={{ height: '600px' }}>
            {activeTab && (
              <Editor
                height="100%"
                language={activeTab.language}
                value={activeTab.code}
                onChange={handleCodeChange}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: 'on',
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                  padding: { top: 16 },
                }}
              />
            )}
          </div>

          <div className="output-card">
            <h3 style={{ margin: 0 }}>Output</h3>
            <div className="output-box">
              {output ? (
                <pre style={{ color: '#ffe3cf', whiteSpace: 'pre-wrap', margin: 0 }}>{output}</pre>
              ) : (
                <span style={{ color: 'var(--text-2)' }}>Run your code to see output here.</span>
              )}
            </div>
          </div>
        </div>
      </main>

      {showFileModal && (
        <div className="file-modal-backdrop">
          <div className="theme-card file-modal">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
              <h2 style={{ margin: 0 }}>File Manager</h2>
              <button type="button" onClick={() => setShowFileModal(false)} className="theme-btn theme-btn-secondary">Close</button>
            </div>

            <div style={{ marginTop: '0.85rem' }}>
              <input type="file" ref={fileInputRef} onChange={handleFileUpload} multiple style={{ display: 'none' }} />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="file-drop"
              >
                {isUploading ? 'Uploading files...' : 'Select files to upload'}
              </button>
            </div>

            {uploadedFiles.length > 0 && (
              <div style={{ marginTop: '0.75rem' }}>
                {uploadedFiles.map((file, idx) => (
                  <div key={idx} className="file-row">
                    <div className="file-meta">
                      <strong>{file.originalName}</strong>
                      <p>{fileService.formatFileSize(file.size)}</p>
                    </div>
                    {fileService.isValidCodeFile(file.originalName) && (
                      <button type="button" onClick={() => loadFileIntoEditor(file)} className="theme-btn theme-btn-primary">
                        Open
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MonacoEditor;
