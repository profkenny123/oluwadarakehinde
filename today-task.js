window.TODAY_TASK = {
  date: '2026-12-16',
  title: 'Obi in Aba: Power, Jobs, Security & Export Hub \u2014 31 days to election',
  desc: 'With 31 days to the 16 January 2027 election, today\u2019s task is to share Peter Obi\u2019s Aba town hall promises: at least 10,000MW electricity, jobs, security, education, healthcare, end borrowing without investment, and transform Aba into an export hub linked with Port Harcourt. Pair this national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '31 DAYS TO ELECTION \u2014 OBI IN ABA: POWER, JOBS, SECURITY & EXPORT HUB',
      '',
      'Peter Obi at the Aba town hall: We will generate, transmit and distribute at least 10,000MW. Any money we borrow must be for investment. Aba will become an export hub linked with Port Harcourt. A child of nobody can become somebody.',
      'Read: https://www.vanguardngr.com/2026/12/obi-promises-power-jobs-security-export-hub-for-aba/',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Education & Skills',
      '\u2022 Entrepreneurship & Small Business',
      '\u2022 Accountable Representation',
      '\u2022 Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #31Days #Aba #PowerJobsSecurity'
    ].join('\n');
  }
};
