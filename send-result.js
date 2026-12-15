(function(){
  'use strict';
  window.sendResultToTeacher = function(grade, student, scores, details){
    const endpoint=String(window.ON_TAP_WEB_APP_URL||'').trim();
    if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)) { alert('Giáo viên chưa cấu hình URL nhận điểm trong config.js.'); return; }
    const name=String(student.name||'').trim(), cls=String(student.className||'').trim(), school=String(student.school||'').trim();
    if(!name || name.length>120 || cls.length>40 || !new RegExp('^'+grade+'[\\s\\-./]*[A-Za-z0-9][A-Za-z0-9\\s./_-]*$','i').test(cls) || school.length>150){ alert('Hãy quay lại phần thông tin và nhập họ tên, lớp đầy đủ, đúng khối (ví dụ '+grade+'A1 hoặc '+grade+'/1).'); return; }
    const [a,b,c]=scores.map(Number);
    if(![a,b,c].every(Number.isFinite)||a<0||a>3.000001||b<0||b>4.000001||c<0||c>3.000001){alert('Điểm không hợp lệ. Hãy kiểm tra lại bài làm.');return;}
    const payload={grade,name,className:cls,school,part1:a,part2:b,part3:c,details};
    const signature=JSON.stringify(payload);
    if(signature.length>30000){alert('Bài làm quá dài để gửi. Hãy báo giáo viên.');return;}
    if(!confirm('Gửi họ tên, lớp, điểm và chi tiết bài làm cho giáo viên?\nTổng điểm hiện tại: '+(a+b+c).toFixed(2)+'/10.\nChỉ hoàn tất khi tab xác nhận báo ĐÃ GỬI KẾT QUẢ.'))return;
    // Dùng lại mã nếu gửi lại cùng một nội dung trong phiên, tránh trùng khi thử lại.
    if(window.__lastTeacherSubmission && window.__lastTeacherSubmission.signature===signature) payload.id=window.__lastTeacherSubmission.id;
    else {payload.id=(window.crypto && typeof window.crypto.randomUUID==='function')?window.crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2);window.__lastTeacherSubmission={signature,id:payload.id};}
    const form=document.createElement('form'); form.method='POST'; form.action=endpoint; form.target='_blank'; form.style.display='none';
    const input=document.createElement('input'); input.type='hidden';input.name='payload';input.value=JSON.stringify(payload);form.appendChild(input);document.body.appendChild(form);form.submit();form.remove();
  };
})();
