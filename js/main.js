// ===== Menu mobile =====
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
});

// ===== Nút play trên thẻ âm thanh trang chủ =====
// Mỗi nút có thuộc tính data-audio trỏ tới file riêng. Bấm lần 1: phát. Bấm lại: dừng.
const playButtons = document.querySelectorAll('.play[data-audio]');

if (playButtons.length) {
  const player = new Audio();
  let current = null; // nút đang được chọn

  const clearMsg = () => document.querySelectorAll('.card-msg').forEach((m) => m.remove());

  playButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      clearMsg();

      // Bấm lại đúng nút đang phát -> tạm dừng; đang dừng -> phát tiếp
      if (current === btn) {
        if (player.paused) player.play();
        else player.pause();
        return;
      }

      // Bấm nút khác -> dừng bài cũ, phát bài mới
      player.pause();
      current = btn;
      player.src = btn.dataset.audio;
      player.play().catch(() => {
        btn.setAttribute('aria-pressed', 'false');
        const msg = document.createElement('p');
        msg.className = 'card-msg';
        msg.textContent = 'Trình duyệt của bạn không hỗ trợ phát âm thanh này. Hãy thử dùng trình duyệt khác hoặc tải file về nghe trực tiếp.';
        btn.closest('.card-body').appendChild(msg);
        current = null;
      });
    });
  });

  // Trạng thái nút luôn đi theo trạng thái thật của trình phát
  player.addEventListener('play', () => {
    playButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === current)));
  });
  player.addEventListener('pause', () => {
    if (current) current.setAttribute('aria-pressed', 'false');
  });
  player.addEventListener('ended', () => {
    if (current) current.setAttribute('aria-pressed', 'false');
    current = null; // bấm lại sẽ phát từ đầu
  });
}

// ===== Trình phát âm thanh trang chi tiết (detail.html) =====
const audio = document.getElementById('sg-audio');

if (audio) {
  const btnPlay = document.getElementById('btn-play');
  const playLabel = document.getElementById('play-label');
  const playIcon = btnPlay.querySelector('.icon-play');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const progress = document.getElementById('progress');
  const timeNow = document.getElementById('time-now');
  const timeTotal = document.getElementById('time-total');
  const msg = document.getElementById('player-msg');
  const cues = document.querySelectorAll('.cue');
  const cueTimes = Array.from(cues, (c) => Number(c.dataset.time));
  const FALLBACK_DURATION = 165; // 02:45, dùng khi chưa tải được file

  const duration = () => audio.duration || FALLBACK_DURATION;
  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  };

  function play() {
    msg.textContent = '';
    audio.play().catch(() => {
      msg.textContent = 'Trình duyệt của bạn không hỗ trợ phát âm thanh này. Hãy thử dùng trình duyệt khác hoặc tải file về nghe trực tiếp.';
    });
  }

  btnPlay.addEventListener('click', () => (audio.paused ? play() : audio.pause()));

  audio.addEventListener('play', () => {
    btnPlay.setAttribute('aria-pressed', 'true');
    playLabel.textContent = 'Tạm dừng';
    playIcon.textContent = '\u23F8';
  });
  audio.addEventListener('pause', () => {
    btnPlay.setAttribute('aria-pressed', 'false');
    playLabel.textContent = 'Phát âm thanh';
    playIcon.textContent = '\u25B8';
  });

  audio.addEventListener('loadedmetadata', () => { timeTotal.textContent = fmt(duration()); });

  audio.addEventListener('timeupdate', () => {
    progress.value = (audio.currentTime / duration()) * 100;
    timeNow.textContent = fmt(audio.currentTime);
    let active = 0;
    cueTimes.forEach((t, i) => { if (audio.currentTime >= t) active = i; });
    cues.forEach((c, i) => c.classList.toggle('active', i === active && !audio.paused));
  });

  progress.addEventListener('input', () => {
    audio.currentTime = (progress.value / 100) * duration();
  });

  // Nút trước / sau: nhảy giữa các mốc thời gian
  btnPrev.addEventListener('click', () => {
    const earlier = cueTimes.filter((t) => t < audio.currentTime - 2);
    audio.currentTime = earlier.length ? earlier[earlier.length - 1] : 0;
  });
  btnNext.addEventListener('click', () => {
    const later = cueTimes.find((t) => t > audio.currentTime);
    if (later !== undefined) audio.currentTime = later;
  });

  cues.forEach((c) => c.addEventListener('click', () => {
    audio.currentTime = Number(c.dataset.time);
    play();
  }));
}

// ===== FAQ accordion (events.html) =====
const faqButtons = document.querySelectorAll('.faq-q');

faqButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const wasOpen = btn.getAttribute('aria-expanded') === 'true';
    // Đóng tất cả, rồi mở mục vừa bấm (nếu trước đó đang đóng)
    faqButtons.forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      document.getElementById(b.getAttribute('aria-controls')).hidden = true;
    });
    if (!wasOpen) {
      btn.setAttribute('aria-expanded', 'true');
      document.getElementById(btn.getAttribute('aria-controls')).hidden = false;
    }
  });
});

// ===== Form liên hệ: kiểm tra dữ liệu (contact.html) =====
const form = document.getElementById('contact-form');

if (form) {
  const errorBox = document.getElementById('form-error');
  const successBox = document.getElementById('form-success');
  const visitFields = document.getElementById('visit-fields');
  const dateInput = document.getElementById('visit-date');
  const MAX_FILE = 10 * 1024 * 1024; // 10MB

  // Không cho chọn ngày trong quá khứ
  dateInput.min = new Date().toISOString().split('T')[0];

  // Khi chọn "Gửi bản thu âm" thì mờ phần gói vé / ngày đi
  form.querySelectorAll('input[name="purpose"]').forEach((r) => {
    r.addEventListener('change', () => {
      const isVisit = form.elements.purpose.value === 'visit';
      visitFields.classList.toggle('is-off', !isVisit);
      form.elements.ticket.disabled = !isVisit;
      dateInput.disabled = !isVisit;
    });
  });

  const setInvalid = (el, bad) => el.setAttribute('aria-invalid', String(bad));

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // không tải lại trang
    successBox.hidden = true;

    const name = form.elements.fullname;
    const email = form.elements.email;
    const phone = form.elements.phone;
    const message = form.elements.message;
    const agree = form.elements.agree;
    const file = form.elements.attachment.files[0];

    const nameOk = name.value.trim().length >= 2;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    const phoneOk = /^(0|\+84)\d{9,10}$/.test(phone.value.replace(/[\s.-]/g, ''));
    const messageOk = message.value.trim().length > 0;

    setInvalid(name, !nameOk);
    setInvalid(email, !emailOk);
    setInvalid(phone, !phoneOk);
    setInvalid(message, !messageOk);

    const problems = [];
    if (!nameOk || !emailOk || !phoneOk || !messageOk) {
      problems.push('Ôi, bạn kiểm tra lại xem đã điền đủ Họ tên, Email hợp lệ và Số điện thoại chưa nhé!');
    }

    // Ngày ghé thăm: không gian nghỉ Thứ 2
    if (!dateInput.disabled && dateInput.value) {
      const day = new Date(dateInput.value + 'T00:00:00').getDay(); // 1 = Thứ 2
      if (day === 1) problems.push('Không gian nghỉ vào Thứ 2, bạn chọn ngày từ Thứ 3 đến Chủ nhật nhé.');
    }

    // Tệp đính kèm: đúng định dạng và dưới 10MB
    if (file) {
      const okType = /\.(mp3|wav|jpe?g|png)$/i.test(file.name);
      if (!okType) problems.push('Tệp đính kèm chỉ hỗ trợ .mp3, .wav, .jpg, .png.');
      else if (file.size > MAX_FILE) problems.push('Tệp đính kèm vượt quá 10MB, bạn chọn tệp nhẹ hơn nhé.');
    }

    if (!agree.checked) {
      problems.push('Bạn nhớ đánh dấu ô đồng ý xác nhận thông tin trước khi bấm gửi nha.');
    }

    if (problems.length) {
      errorBox.innerHTML = problems.map((p) => '<p style="margin:0 0 4px">' + p + '</p>').join('');
      errorBox.hidden = false;
      errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Thành công (mô phỏng, chưa gửi dữ liệu đi đâu)
    errorBox.hidden = true;
    successBox.hidden = false;
    form.reset();
    visitFields.classList.remove('is-off');
    form.elements.ticket.disabled = false;
    dateInput.disabled = false;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}