window.TODAY_TASK = {
  date: '2026-11-26',
  title: 'Share Obi’s Edo town hall message and Oluwadara Kehinde’s local agenda — 51 days to election',
  desc: 'With 51 days to the 16 January 2027 election, today’s task is to share Peter Obi’s recent town hall in Benin City, Edo State (promises of a united Nigeria, fight against corruption, safe schools free of kidnapping, and shift to production) paired with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '51 DAYS TO ELECTION — OBI IN EDO + LOCAL AGENDA',
      '',
      'Peter Obi and Rabiu Kwankwaso held a town hall in Benin City. He promised to unite Nigeria, fight corruption, ensure children go to school safely without kidnapping, and move the economy from consumption to production so people can have jobs.',
      '',
      'Pair the national vision with Oluwadara Kehinde (Akan)’s local agenda for Yewa North / Imeko-Afon:',
      '• Education & Skills',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      'Get your PVC. Engage friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more and join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #51Days #Edo'
    ].join('\n');
  }
};
