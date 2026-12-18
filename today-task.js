window.TODAY_TASK = {
  date: '2026-12-18',
  title: 'Supreme Court Affirms NDC Registration — 29 days to election',
  desc: 'With 29 days to the 16 January 2027 election, today\u2019s task is to share the Supreme Court decision affirming the registration of the Nigeria Democratic Congress (NDC). The platform for Peter Obi and Rabiu Kwankwaso is now secure. Pair this national milestone with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '29 DAYS TO ELECTION — SUPREME COURT AFFIRMS NDC',
      '',
      'The Supreme Court has affirmed the registration of the Nigeria Democratic Congress (NDC). In a 3-2 decision, the apex court dismissed the appeal challenging NDC\u2019s recognition by INEC. The platform for Peter Obi and Rabiu Kwankwaso is secure.',
      'Read: https://tribuneonlineng.com/just-in-supreme-court-dismisses-appeal-against-ndcs-registration/',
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
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #29Days #SupremeCourt #NDC'
    ].join('\n');
  }
};
