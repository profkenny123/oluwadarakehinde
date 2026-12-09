window.TODAY_TASK = {
  date: '2026-12-09',
  title: 'Share the NDC Manifesto: A New and Productive Nigeria Is Possible \u2014 38 days to election',
  desc: 'With 38 days to the 16 January 2027 election, today\'s task is to share the newly unveiled NDC manifesto by Peter Obi and Rabiu Kwankwaso: one term, over 10% GDP growth, production over consumption, jobs, security, education, healthcare and 10,000MW power. Pair it with Oluwadara Kehinde (Akan)\'s local people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile2.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '38 DAYS TO ELECTION \u2014 NDC MANIFESTO + LOCAL AGENDA',
      '',
      'Peter Obi & Kwankwaso unveiled the NDC manifesto: A New and Productive Nigeria Is Possible. One term. 10%+ growth. Production, jobs, security, education, power.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)\'s agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment',
      '\u2022 Agriculture & Value Addition',
      '\u2022 Education & Skills',
      '\u2022 Accountable Representation & Rural Welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #38Days #Manifesto'
    ].join('\n');
  }
};
