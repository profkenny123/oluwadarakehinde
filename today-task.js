window.TODAY_TASK = {
  date: '2026-11-30',
  title: 'Share Peter Obi’s Osun visit and Oluwadara Kehinde’s local agenda — 47 days to election',
  desc: 'With 47 days to the 16 January 2027 election, today’s task is to share Peter Obi’s recent visit to Osun State. He attended worship centres and a town hall in Osogbo, urging prayers for leaders to use public money for public good, promising to fight corruption to a standstill, deliver at least 10,000MW of electricity, move Nigeria from a consuming to a producing economy, and ensure functional primary healthcare centres in every ward. Pair this national vision with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '47 DAYS TO ELECTION — OBI IN OSUN + LOCAL AGENDA',
      '',
      'Peter Obi visited Osun State on 29 November, attended worship centres and a town hall in Osogbo.',
      'He urged Nigerians to pray for political leaders to make decisions that boost development and use public money for public good.',
      'He promised: fight corruption to a standstill, generate/transmit/distribute at least 10,000MW electricity, move from consumption to production, and functional primary healthcare centres in every political ward.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)’s local agenda for Yewa North / Imeko-Afon:',
      '• Youth Empowerment — skills, jobs, digital training, voice in governance',
      '• Agriculture & Value Addition — modern practices for farmers',
      '• Entrepreneurship & Small Business — support for traders and startups',
      '• Education & Skills — vocational, digital, IT pathways',
      '• Accountable Representation — year-round engagement and oversight',
      '• Infrastructure & Rural Welfare — roads, water, power, community welfare',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #47Days #Osun'
    ].join('\n');
  }
};
