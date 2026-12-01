window.TODAY_TASK = {
  date: '2026-12-01',
  title: 'Share opposition unity and Oluwadara Kehinde\u2019s local agenda \u2014 46 days to election',
  desc: 'With 46 days to the 16 January 2027 election, today\u2019s task is to share the news that opposition parties, including the NDC, have agreed to work together. At the Abuja summit, they resolved to coordinate activities, set up a Presidential Candidates\u2019 Steering Committee, and establish joint election protection measures. Peter Obi called for constructive engagement with the INEC Chairman on election preparedness. Pair this national movement with Oluwadara Kehinde (Akan)\u2019s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '46 DAYS TO ELECTION \u2014 OPPOSITION UNITY + LOCAL AGENDA',
      '',
      'Opposition parties including NDC agreed to work together at the Abuja summit on 30 November.',
      'They set up a Presidential Candidates\u2019 Steering Committee and joint election protection measures.',
      'Peter Obi called for constructive engagement with the INEC Chairman on readiness for credible polls.',
      '',
      'Pair the national movement with Oluwadara Kehinde (Akan)\u2019s local agenda for Yewa North / Imeko-Afon:',
      '\u2022 Youth Empowerment \u2014 skills, jobs, digital training, voice in governance',
      '\u2022 Agriculture & Value Addition \u2014 modern practices for farmers',
      '\u2022 Entrepreneurship & Small Business \u2014 support for traders and startups',
      '\u2022 Education & Skills \u2014 vocational, digital, IT pathways',
      '\u2022 Accountable Representation \u2014 year-round engagement and oversight',
      '\u2022 Infrastructure & Rural Welfare \u2014 roads, water, power, community welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #46Days #OppositionUnity'
    ].join('\n');
  }
};
