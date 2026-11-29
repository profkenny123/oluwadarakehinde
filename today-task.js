window.TODAY_TASK = {
  date: '2026-11-29',
  title: 'Share Oluwadara Kehinde’s people-centred agenda and the 48-day countdown — engage friends and family',
  desc: 'With 48 days to the 16 January 2027 election, today’s task is to share Oluwadara Kehinde (Akan)’s clear local agenda for Yewa North / Imeko-Afon and the national vision of a New Nigeria under Peter Obi and the NDC. Engage your friends and family. Get your PVC. OK is Okay. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '48 DAYS TO ELECTION — OLUWADARA KEHINDE FOR YEWA NORTH / IMEKO-AFON',
      '',
      'Oluwadara Kehinde (Akan) is the NDC candidate bringing homegrown, transparent, people-centred representation to Yewa North / Imeko-Afon.',
      '',
      'His agenda:',
      '• Youth Empowerment — skills, jobs, digital training, voice in governance',
      '• Agriculture & Value Addition — modern practices for farmers',
      '• Entrepreneurship & Small Business — support for traders and startups',
      '• Education & Skills — vocational, digital, IT pathways',
      '• Accountable Representation — year-round engagement and oversight',
      '• Infrastructure & Rural Welfare — roads, water, power, community welfare',
      '',
      'Pair this with Peter Obi’s national vision: unite Nigeria, fight corruption, safe schools, from consumption to production, 10,000MW power.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #48Days'
    ].join('\n');
  }
};
