window.TODAY_TASK = {
  date: '2027-01-01',
  title: 'Happy New Year 2027 — 15 Days to Reclaim Nigeria',
  desc: 'With 15 days until the 16 January 2027 election, today’s task is to share Peter Obi’s New Year message of hope, courage and civic responsibility. Urge friends, family and neighbours to use this New Year as the moment to free ourselves from hunger, insecurity and corruption by collecting PVCs and voting for competence. Pair the national call with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Engage, mobilise, get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      'HAPPY NEW YEAR 2027 — 15 DAYS TO RECLAIM NIGERIA',
      '',
      'Peter Obi’s New Year message: Restore faith in our nation and reclaim our civic responsibilities. This is the year to free ourselves from hunger, insecurity and corruption. In 16 days we decide.',
      'Read/Share: https://x.com/PeterObi/status/2138930998091870298',
      '',
      'Oluwadara Kehinde (Akan) for Yewa North / Imeko-Afon joins the call. Pair the national vision with his people-centred agenda:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Education & Skills',
      '• Entrepreneurship & Small Business',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      '15 days to 16 January 2027. Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Learn more & join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #15Days #HappyNewYear #GetYourPVC'
    ].join('\n');
  }
};