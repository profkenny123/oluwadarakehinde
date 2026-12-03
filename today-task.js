window.TODAY_TASK = {
  date: '2026-12-03',
  title: 'Share Oluwadara Kehinde’s education & skills agenda with Peter Obi’s national vision — 44 days to election',
  desc: 'With 44 days to the 16 January 2027 election, today’s task is to share Oluwadara Kehinde (Akan)’s people-centred agenda on Education & Skills for Yewa North / Imeko-Afon. Pair it with Peter Obi’s national emphasis on education as the foundation of development. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile2.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '44 DAYS TO ELECTION — EDUCATION & SKILLS + LOCAL AGENDA',
      '',
      'Oluwadara Kehinde (Akan) prioritises Education & Skills for Yewa North / Imeko-Afon: vocational training, digital education, IT skills and practical learning pathways for the modern economy. Support for teachers and learners across the constituency.',
      '',
      'This aligns with Peter Obi’s national vision of education as the bedrock of development — investing in classrooms, teachers, and skills so young people can thrive.',
      '',
      'Other pillars of the local agenda:',
      '• Youth Empowerment — skills, jobs, digital training, voice in governance',
      '• Agriculture & Value Addition — modern practices for farmers',
      '• Entrepreneurship & Small Business — support for traders and startups',
      '• Accountable Representation — year-round engagement and oversight',
      '• Infrastructure & Rural Welfare — roads, water, power, community welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #44Days #Education'
    ].join('\n');
  }
};
