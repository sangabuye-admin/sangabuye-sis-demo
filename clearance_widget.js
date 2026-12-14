// SANGABUYE SIS - UNIVERSAL MULTI-DEPARTMENT CLEARANCE WIDGET
(function() {
  const path = window.location.pathname.toLowerCase();
  let deptKey = 'class';
  let deptTitle = 'Mlezi wa Darasa / Bweni (Class Teacher / Matron)';
  let isMasterView = false;

  if (path.includes('library') || path.includes('librarian')) {
    deptKey = 'lib';
    deptTitle = 'Maktaba ya Shule (School Library)';
  } else if (path.includes('academic')) {
    deptKey = 'acad';
    deptTitle = 'Ofisi ya Mtaaluma (Academic Office)';
  } else if (path.includes('accountant') || path.includes('bursar')) {
    deptKey = 'acc';
    deptTitle = 'Ofisi ya Mhasibu (Accounts Office)';
    isMasterView = true;
  } else if (path.includes('headmaster')) {
    deptKey = 'hm';
    deptTitle = 'Ofisi ya Mkuu wa Shule (Headmaster Final Approval)';
    isMasterView = true;
  }

  function getTaalumaStudents() {
    if (typeof SGB === 'undefined' || !SGB.select) return [];
    const a = SGB.select('academic_students') || [];
    const b = SGB.select('students') || [];
    const c = (SGB.select('users_profile') || []).filter(u => (u.role || '').toLowerCase() === 'student');
    const map = new Map();
    [...a, ...b, ...c].forEach(s => {
      const name = (s.full_name || s.name || '').trim();
      if (name && !map.has(name.toLowerCase())) {
        map.set(name.toLowerCase(), {
          full_name: name, class_name: s.class_name || s.form || '-',
          prem_no: s.prem_no || s.reg_or_staff_no || '-', student_category: s.student_category || 'Kutwa',
          gender: s.gender || '-', photo: s.photo || s.avatar || ''
        });
      }
    });
    return Array.from(map.values()).sort((x, y) => x.full_name.localeCompare(y.full_name));
  }
  window.openDeptClearanceModal = async function() {
    if (typeof SGB !== 'undefined' && SGB.pullFromCloud) {
      await SGB.pullFromCloud('academic_students');
      await SGB.pullFromCloud('students');
      await SGB.pullFromCloud('student_clearances');
    }
    let modal = document.getElementById('sgbUniversalClrModal');
    if (modal) modal.remove();

    const sts = getTaalumaStudents();
    const clrs = (typeof SGB !== 'undefined' && SGB.select) ? SGB.select('student_clearances') : [];

    modal = document.createElement('div');
    modal.id = 'sgbUniversalClrModal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.72);z-index:99999;display:flex;align-items:center;justify-content:center;padding:12px;';

    modal.innerHTML = `
      <div style="background:#fff;width:100%;max-width:920px;max-height:92vh;overflow-y:auto;border-radius:12px;padding:18px;box-shadow:0 15px 40px rgba(0,0,0,0.3);font-family:'Segoe UI',sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0f294a;padding-bottom:8px;margin-bottom:12px;">
          <strong style="color:#0f294a;font-size:15px;">📜 CLEARANCE YA MWANAFUNZI — ${deptTitle.toUpperCase()}</strong>
          <button onclick="document.getElementById('sgbUniversalClrModal').remove()" style="background:#dc2626;color:#fff;border:none;padding:5px 10px;border-radius:6px;cursor:pointer;font-weight:bold;">✕ Funga</button>
        </div>

        <div style="background:#f8fafc;border:1px solid #cbd5e1;padding:12px;border-radius:8px;margin-bottom:12px;">
          <div style="font-size:12px;font-weight:bold;color:#1e3a8a;margin-bottom:6px;">✍️ Weka Maoni & Saini Sehemu ya ${deptTitle}:</div>
          <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;">
            <input type="text" id="wClrStName" list="wClrStList" placeholder="Andika herufi chache za jina la mwanafunzi (Taaluma)..." style="padding:8px;border:1px solid #cbd5e1;border-radius:6px;font-size:12.5px;">
            <datalist id="wClrStList">${sts.map(s => `<option value="${s.full_name}">${s.class_name} | PREM: ${s.prem_no}</option>`).join('')}</datalist>
            <input type="text" id="wClrComment" placeholder="Maoni yako (mf. Safi, nimeidhinisha)" style="padding:8px;border:1px solid #cbd5e1;border-radius:6px;font-size:12.5px;">
            <button onclick="submitDeptClearanceSign()" style="background:#059669;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:bold;cursor:pointer;">✅ Saini Sehemu Yangu</button>
          </div>
          ${isMasterView ? `<div style="margin-top:8px;text-align:right;"><a href="clearance_form.html" target="_blank" style="display:inline-block;background:#1d4ed8;color:#fff;padding:6px 12px;border-radius:6px;text-decoration:none;font-size:12px;font-weight:bold;">🖨️ Fungua & Chapisha Fomu Kuu ya A4 PDF</a></div>` : ''}
        </div>

        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:11.5px;">
            <thead>
              <tr style="background:#eff6ff;color:#0f294a;">
                <th style="border:1px solid #cbd5e1;padding:6px;">Mwanafunzi</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Kidato</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Mhasibu</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Maktaba</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Nidhamu</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Mtaaluma</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Darasa</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Makamu</th>
                <th style="border:1px solid #cbd5e1;padding:6px;">Mkuu</th>
              </tr>
            </thead>
            <tbody>
              ${clrs.map(c => `<tr>
                <td style="border:1px solid #cbd5e1;padding:6px;"><b>${c.student_name}</b></td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.class_name || '-'}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.acc_status === 'SIGNED' ? '✅' : '⏳'}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.lib_status === 'SIGNED' ? '✅' : '⏳'}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.disc_status === 'SIGNED' ? '✅' : (c.disc_status === 'BLOCKED' ? '⛔' : '⏳')}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.acad_status === 'SIGNED' ? '✅' : '⏳'}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.class_status === 'SIGNED' ? '✅' : '⏳'}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.dep_status === 'SIGNED' ? '✅' : '⏳'}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;">${c.hm_status === 'SIGNED' ? '✅' : '⏳'}</td>
              </tr>`).join('') || '<tr><td colspan="9" style="padding:10px;text-align:center;">Hakuna fomu za clearance bado.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;
    document.body.appendChild(modal);
  };
  window.submitDeptClearanceSign = function() {
    const rawName = (document.getElementById('wClrStName')?.value || '').trim();
    const comment = (document.getElementById('wClrComment')?.value || '').trim() || 'Safi, nimeidhinisha';
    const st = getTaalumaStudents().find(s => s.full_name.toLowerCase() === rawName.toLowerCase());
    if (!st) return alert('⚠️ Tafadhali chagua jina halali la mwanafunzi kutoka orodha ya Ofisi ya Taaluma!');

    const user = (typeof SGB !== 'undefined' && SGB.getCurrentUser) ? (SGB.getCurrentUser() || { full_name: deptTitle }) : { full_name: deptTitle };
    const allClr = SGB.select('student_clearances');
    const existing = allClr.find(x => (x.student_name || '').toLowerCase() === st.full_name.toLowerCase());

    const patch = {
      student_name: st.full_name, class_name: st.class_name, prem_no: st.prem_no,
      student_category: st.student_category, gender: st.gender,
      [deptKey + '_status']: 'SIGNED',
      [deptKey + '_comment']: comment,
      [deptKey + '_signed_by']: user.full_name || deptTitle,
      [deptKey + '_signed_at']: new Date().toLocaleDateString('sw-TZ')
    };

    if (existing) SGB.update('student_clearances', existing.id, patch);
    else SGB.insert('student_clearances', { ...patch, tx_date: new Date().toISOString().slice(0, 10) });

    alert('✅ Saini na maoni ya ' + deptTitle + ' vimehifadhiwa kwenye Fomu Kuu ya Clearance!');
    openDeptClearanceModal();
  };

  window.addEventListener('DOMContentLoaded', function() {
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.innerHTML = '📜 Saini Clearance';
    fab.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:9998;background:linear-gradient(90deg,#0f294a,#059669);color:#fff;border:2px solid #fff;padding:10px 16px;border-radius:30px;font-weight:bold;font-size:12.5px;box-shadow:0 4px 14px rgba(0,0,0,0.3);cursor:pointer;';
    fab.onclick = openDeptClearanceModal;
    document.body.appendChild(fab);
  });
})();
