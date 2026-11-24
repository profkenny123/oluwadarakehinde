window.TODAY_TASK = {
  date: '2026-11-24',
  title: 'Share the unity message: NDC and Peter Obi are focused and determined — 53 days to election',
  desc: 'With 53 days to the 16 January 2027 election, today’s task is to share the NDC’s clear denial of any rift with presidential candidate Peter Obi over campaign funding. The party and candidate remain united, focused and determined. Pair it with Oluwadara Kehinde (Akan)’s local agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '53 DAYS TO ELECTION — NDC & OBI UNITED AND FOCUSED',
      '',
      'NDC Campaign Council: Reports of any rift with Peter Obi over campaign funding are completely false. Obi has not complained about funds. We are united, focused and determined to win and offer Nigerians a credible alternative.',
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
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #53Days #Unity'
    ].join('\n');
  }
};
