/* VoiceHub AI - Document Management System JS */

document.addEventListener('DOMContentLoaded', () => {
  const dropzone = document.querySelector('#doc-dropzone');
  const fileInput = document.querySelector('#doc-file-input');
  const fileTableBody = document.querySelector('#file-table-body');
  const folderChips = document.querySelectorAll('.folder-chip');
  const fileSearchInput = document.querySelector('#file-search-input');

  let defaultFiles = [
    { name: 'Skyline_Tower_Brochure.pdf', folder: 'Property Brochures', type: 'PDF', size: '4.2 MB', date: '2026-08-04' },
    { name: 'Penthouse_Floor_Plan_A1.docx', folder: 'Floor Plans', type: 'DOCX', size: '1.8 MB', date: '2026-08-03' },
    { name: 'Master_Lease_Agreement_Draft.pdf', folder: 'Legal Documents', type: 'PDF', size: '3.1 MB', date: '2026-08-02' },
    { name: 'Q3_Price_List_Residences.xlsx', folder: 'Price Sheets', type: 'XLSX', size: '850 KB', date: '2026-08-01' },
    { name: 'Facade_Render_4K.png', folder: 'Images', type: 'PNG', size: '12.4 MB', date: '2026-07-30' },
    { name: 'Site_Walkthrough_Overview.mp4', folder: 'Videos', type: 'Videos', size: '45.0 MB', date: '2026-07-28' }
  ];

  let currentCategory = 'All';

  function renderFileList() {
    if (!fileTableBody) return;
    fileTableBody.innerHTML = '';

    const searchTerm = fileSearchInput ? fileSearchInput.value.toLowerCase() : '';

    const filtered = defaultFiles.filter(file => {
      const matchesCategory = (currentCategory === 'All' || file.folder === currentCategory);
      const matchesSearch = file.name.toLowerCase().includes(searchTerm) || file.folder.toLowerCase().includes(searchTerm);
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      fileTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 24px; color: var(--text-secondary);">No documents found in this folder.</td></tr>`;
      return;
    }

    filtered.forEach((file, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div style="display:flex; align-items:center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            <strong>${file.name}</strong>
          </div>
        </td>
        <td><span class="badge badge-teal">${file.folder}</span></td>
        <td>${file.size}</td>
        <td>${file.date}</td>
        <td>
          <button class="btn-icon btn-sm btn-download" title="Download" onclick="alert('Downloading ${file.name}...')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
          <button class="btn-icon btn-sm btn-delete" title="Delete" data-index="${index}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-primary)" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </td>
      `;

      const deleteBtn = tr.querySelector('.btn-delete');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
          defaultFiles.splice(index, 1);
          renderFileList();
        });
      }

      fileTableBody.appendChild(tr);
    });
  }

  // Drag & drop handlers
  if (dropzone) {
    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      }, false);
    });

    dropzone.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      handleFileUpload(files);
    });

    dropzone.addEventListener('click', () => {
      if (fileInput) fileInput.click();
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', () => {
      handleFileUpload(fileInput.files);
    });
  }

  function handleFileUpload(files) {
    if (!files || files.length === 0) return;
    Array.from(files).forEach(f => {
      defaultFiles.unshift({
        name: f.name,
        folder: currentCategory === 'All' ? 'Property Brochures' : currentCategory,
        type: f.name.split('.').pop().toUpperCase(),
        size: (f.size / (1024 * 1024)).toFixed(1) + ' MB',
        date: new Date().toISOString().split('T')[0]
      });
    });
    renderFileList();
  }

  // Folder category switching
  folderChips.forEach(chip => {
    chip.addEventListener('click', () => {
      folderChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentCategory = chip.dataset.category || 'All';
      renderFileList();
    });
  });

  if (fileSearchInput) {
    fileSearchInput.addEventListener('input', renderFileList);
  }

  renderFileList();
});
