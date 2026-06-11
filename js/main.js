$(function () {
  $('header nav > ul > li').mouseenter(function () {
    $(this).find('ul').stop().slideDown(200)
  })
  $('header nav > ul > li').mouseleave(function () {
    $('header ul ul').stop().slideUp(200)
  })
  let pageOffsetTop = $('.lawyer').offset().top;

  $(window).resize(function () {
    pageOffsetTop = $('.lawyer').offset().top;
  });

  $('header .hamburger').click(function () {
    $('.mobilemenu').toggleClass('on')
  })
  let animated = false;
  $(window).scroll(function () {
    if ($(window).scrollTop() >= pageOffsetTop) {
      $('header h1 img').attr('src', 'images/logo_b.png')
      $('header nav').css('color', '#275F98')
      $('header').css({
        'box-shadow': '0 2px 5px rgba(0,0,0,0.1)',
        'background': 'rgba(255,255,255,0.7)',
        'backdrop-filter': 'blur(10px)'
      })
      $('.hamburger span').addClass('on')
      $('header nav>ul>li').addClass('on')
    } else {
      $('header h1 img').attr('src', 'images/logo_w.png')
      $('header nav').css('color', '#fff')
      $('header').css({
        'box-shadow': '0 2px 5px rgba(0,0,0,0.1)',
        'background': 'none',
        'backdrop-filter': 'blur(0px)'
      })
      $('header nav>ul>li').removeClass('on')
      $('.hamburger span').removeClass('on')
    }
  })
  // footer-btn
 $(window).on('scroll resize', function () {
    const footerTop = $('footer').offset().top;
    const windowBottom = $(window).scrollTop() + $(window).height();
    let move = windowBottom - footerTop;
    move = Math.max(0, Math.min(move, 170));

    $('.diag_circle_btn').css(
        'transform',
        `translateY(-${move}px)`
    );

});
  const observerOptions = {
    threshold: 0.5
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $(entry.target).find('.count_num').each(function () {
          const $this = $(this);
          const target = $this.data('count');

          $({ val: 0 }).animate({ val: target }, {
            duration: 1500,
            step: function () { $this.text(Math.floor(this.val).toLocaleString()); },
            complete: function () { $this.text(target.toLocaleString()); }
          });
        });
      } else {
        $(entry.target).find('.count_num').text('0').stop();
      }
    });
  }, observerOptions);
  observer.observe(document.querySelector('.count'));

})

// 30초 자가진단
let mDiagData = { debt: 0, property: 0, income: 0, family: 1 };
function openDiagPopup() {
  document.getElementById('diagModal').classList.add('open');
}

function closeDiagPopup() {
  document.getElementById('diagModal').classList.remove('open');
  resetMDiag();
}

function nextMStep(step) {
  if (step === 1) {
    const dVal = Number(document.getElementById('mInputDebt').value) * 10000;
    if (!dVal || dVal <= 0) { alert('총 채무액을 정확히 입력해 주세요.'); return; }
    if (dVal < 10000000) { alert('총 채무가 최소 1,000만 원 이상이어야 신청 자격 조회가 가능합니다.'); return; }
    if (dVal > 2500000000) { alert('총 채무가 25억 원을 초과하면 개인회생 진행이 어렵습니다.'); return; }
    mDiagData.debt = dVal;
  }

  if (step === 2) {
    const pVal = Number(document.getElementById('mInputProperty').value) * 10000;
    if (pVal >= mDiagData.debt) {
      alert('보유 재산이 채무보다 많으면 법원 탕감 제도를 이용할 수 없습니다.');
      return;
    }
    mDiagData.property = pVal;
  }

  if (step === 3) {
    const iVal = Number(document.getElementById('mInputIncome').value) * 10000;
    const fVal = Number(document.getElementById('mInputFamily').value);
    if (!iVal || iVal <= 0) { alert('월 소득 금액을 입력해 주세요.'); return; }

    mDiagData.income = iVal;
    mDiagData.family = fVal;

    calculateRealSolution();
  }

  document.querySelector(`.m_step[data-mstep="${step}"]`).classList.remove('active');
  const next = step + 1;
  document.querySelector(`.m_step[data-mstep="${next}"]`).classList.add('active');
  document.getElementById('modalProgressBar').style.width = `${(next / 4) * 100}%`;

  document.querySelector('.modal_scroll_area').scrollTop = 0;
}

function calculateRealSolution() {
  const legalLivingExpenses = [0, 1563751, 2572216, 3284335, 3972709];
  const myExpense = mDiagData.family <= 4
    ? legalLivingExpenses[mDiagData.family]
    : legalLivingExpenses[4] + ((mDiagData.family - 4) * 680000);
  let titleText = "";
  let emojiText = "✨";
  let monthlyPay = 0;
  let totalPay = 0;
  let totalCut = 0;
  let cutPercent = 0;
  const paymentMonths = 36;
  if (mDiagData.income <= myExpense) {
    titleText = "당신은 [개인파산 면책] 신청 최적 자격입니다.";
    emojiText = "🎉";
    monthlyPay = 0;
    totalPay = 0;
    totalCut = mDiagData.debt;
    cutPercent = 100;
  }
  else {
    titleText = "당신은 [개인회생 신청]이 가능합니다.";
    monthlyPay = mDiagData.income - myExpense;

    if ((monthlyPay * paymentMonths) < mDiagData.property) {
      monthlyPay = Math.ceil(mDiagData.property / paymentMonths);
    }

    if (monthlyPay >= mDiagData.income) {
      monthlyPay = Math.floor(mDiagData.income * 0.8);
    }

    totalPay = monthlyPay * paymentMonths;

    if (totalPay >= mDiagData.debt) {
      totalPay = mDiagData.debt;
      totalCut = 0;
      cutPercent = 0;
      titleText = "회생 실익 낮음 (대리인 우회 상담 필요)";
      emojiText = "⚠️";
    } else {
      totalCut = mDiagData.debt - totalPay;
      cutPercent = Math.round((totalCut / mDiagData.debt) * 100);
    }
  }
  document.getElementById('resEmoji').textContent = emojiText;
  document.getElementById('resStatusTitle').textContent = titleText;
  document.getElementById('lblMonthly').textContent = (monthlyPay === 0) ? "0원 (면제)" : (Math.round(monthlyPay / 10000)).toLocaleString() + " 만원";
  document.getElementById('lblTotalPayment').textContent = (Math.round(totalPay / 10000)).toLocaleString() + " 만원";
  document.getElementById('lblPercent').textContent = cutPercent + "%";
  document.getElementById('lblTotalCut').textContent = (Math.round(totalCut / 10000)).toLocaleString() + " 만원";
}
function submitMDiag(event) {
  event.preventDefault();
  document.querySelector(`.m_step[data-mstep="${target = 4}"]`).classList.remove('active');
  document.querySelector(`.m_step[data-mstep="5"]`).classList.add('active');
  document.getElementById('modalProgressBar').style.width = '100%';
}
function resetMDiag() {
  document.getElementById('mDiagSubmitForm').reset();
  document.getElementById('mInputDebt').value = '';
  document.getElementById('mInputProperty').value = '';
  document.getElementById('mInputIncome').value = '';
  document.getElementById('mInputFamily').value = '1';
  document.querySelectorAll('.m_step').forEach(s => s.classList.remove('active'));
  document.querySelector(`.m_step[data-mstep="1"]`).classList.add('active');
  document.getElementById('modalProgressBar').style.width = '25%';
  mDiagData = { debt: 0, property: 0, income: 0, family: 1 };
}