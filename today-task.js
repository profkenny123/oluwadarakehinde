window.TODAY_TASK = {
  date: '2026-12-04',
  title: 'Promote Oluwadara Kehinde (Akan) for Yewa North/Imeko-Afon — 43 days to election',
  desc: 'With 43 days to the 16 January 2027 election, today\u2019s task is to share a message promoting Oluwadara Kehinde (Akan) as the NDC candidate. Engage friends and family with his people-centred agenda and the national vision. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/candidate-profile2.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '43 DAYS TO ELECTION — SUPPORT OLUWADARA KEHINDE (AKAN)',
      '',
      'Oluwadara Kehinde (Akan) is the NDC candidate for Yewa North / Imeko-Afon Federal Constituency 2027.',
      'Homegrown leadership. Transparent representation. People-centred solutions for our communities.',
      '',
      'His agenda focuses on:',
      '• Education & Skills',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      'Pair this with Peter Obi\u2019s national vision of a New Nigeria that works for everyone.',
      '',
      'Get your PVC. Talk to friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Join and share: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #43Days'
    ].join('\n');
  }
};
