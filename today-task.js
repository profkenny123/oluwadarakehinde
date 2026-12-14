window.TODAY_TASK = {
  date: '2026-12-14',
  title: 'Much Ado About NDC Manifesto: Share the vision of a productive Nigeria — 33 days to election',
  desc: 'With 33 days to the 16 January 2027 election, today’s task is to share the discussion around the NDC manifesto “A New and Productive Nigeria Is Possible, and Nigeria Will Be OK”. The plan pledges a single four-year term, over 10% GDP growth through production, jobs, security, education and accountability. Pair it with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '33 DAYS TO ELECTION — NDC MANIFESTO: A PRODUCTIVE NIGERIA IS POSSIBLE',
      '',
      'Peter Obi and Rabiu Kwankwaso’s plan: Single four-year term. Over 10% annual GDP growth. Shift from consumption to production. 10,000MW electricity. Jobs, security, education, healthcare. Judge us by results, not speeches.',
      'Read the analysis: https://www.thisdaylive.com/2026/12/14/much-ado-about-ndcs-manifesto/',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Education & Skills',
      '• Entrepreneurship & Small Business',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #33Days #Manifesto #ProductiveNigeria'
    ].join('\n');
  }
};
