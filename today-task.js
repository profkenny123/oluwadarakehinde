window.TODAY_TASK = {
  date: '2026-11-23',
  title: 'Share NDC Chairman’s call: Peter Obi is Nigeria’s hope — 54 days to election',
  desc: 'With 54 days to the 16 January 2027 election, today’s task is to share the NDC National Chairman’s declaration that Peter Obi is Nigeria’s only hope to protect lives, reposition the economy and rebuild the country. Pair it with Oluwadara Kehinde (Akan)’s local agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '54 DAYS TO ELECTION — PETER OBI IS NIGERIA’S HOPE',
      '',
      'NDC National Chairman Sen. Moses Cleopas: Peter Obi is Nigeria’s only hope to protect lives, reposition the economy and rebuild the country. Treat 2027 as a referendum on performance.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)’s local agenda for Yewa North / Imeko-Afon:',
      '• Accountable Representation',
      '• Youth Empowerment',
      '• Education & Skills',
      '• Agriculture & Value Addition',
      '• Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Engage friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more and join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #54Days #Hope'
    ].join('\n');
  }
};
