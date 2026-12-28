window.TODAY_TASK = {
  date: '2026-12-28',
  title: '19 Days to Election: Homegrown Leadership for Yewa North / Imeko-Afon — Vote Oluwadara Kehinde (Akan)',
  desc: 'Today, 28 December 2026, with only 19 days until the 16 January 2027 election. Oluwadara Kehinde (Akan) is the homegrown NDC candidate for Yewa North/Imeko-Afon — Chartered Accountant (ICAN), NIM member, with experience in public financial management and cybersecurity. His people-centred agenda focuses on youth empowerment, agriculture and value addition, entrepreneurship, education and skills, accountable representation, and infrastructure and rural welfare. Representation must deliver year-round results, not only campaign promises. Share this with friends and family in the constituency. Get your PVC. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '19 DAYS TO ELECTION — HOMEGROWN LEADERSHIP FOR YEWA NORTH / IMEKO-AFON',
      '',
      'Oluwadara Kehinde (Akan) — NDC candidate. Homegrown. Experienced. Committed to people-centred representation.',
      '',
      'His agenda for our constituency:',
      '• Youth Empowerment',
      '• Agriculture & Value Addition',
      '• Entrepreneurship & Small Business',
      '• Education & Skills',
      '• Accountable Representation',
      '• Infrastructure & Rural Welfare',
      '',
      '19 days to 16 January 2027. Get your PVC. Engage friends and family. Vote Oluwadara Kehinde (Akan).',
      'OK is Okay. NDC is Okay. Nigeria will be Okay.',
      '',
      'Learn more & join: ' + link,
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #19Days #OluwadaraKehinde #HomegrownLeadership'
    ].join('\n');
  }
};
