window.TODAY_TASK = {
  date: '2026-11-25',
  title: 'Share the 52-day countdown and local engagement — Oluwadara Kehinde (Akan) is on the ground',
  desc: 'With 52 days to the 16 January 2027 election, today’s task is to share a recent gallery image from community engagement in Yewa North / Imeko-Afon together with Oluwadara Kehinde (Akan)’s people-centred agenda. Engage friends and family. Get your PVC. A New Nigeria is Possible.',
  image: '/gallery/Igan Okoto Engagement.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '52 DAYS TO ELECTION — LOCAL ENGAGEMENT ON THE GROUND',
      '',
      'Oluwadara Kehinde (Akan) continues people-centred mobilisation across Yewa North / Imeko-Afon. Homegrown leadership focused on youth empowerment, agriculture and value addition, entrepreneurship and small business, education and skills, accountable representation, and infrastructure and rural welfare.',
      '',
      'Pair the local work with Peter Obi’s national vision of security, 10,000 MW power, free basic education and primary healthcare.',
      '',
      'Get your PVC. Engage friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'See more and join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #52Days'
    ].join('\n');
  }
};
