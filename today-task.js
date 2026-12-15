window.TODAY_TASK = {
  date: '2026-12-15',
  title: 'NDC Agents Ready: Protect every vote — 32 days to election',
  desc: 'With 32 days to the 16 January 2027 election, today’s task is to share the news that the Nigeria Democratic Congress (NDC) has completed 100% submission of its polling unit agents to INEC. Party leader Seriake Dickson confirmed the achievement and announced training for agents. Pair this organisational readiness with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon. Engage friends and family. Get your PVC. Every vote must count. A New Nigeria is Possible.',
  image: '/assets/candidate-profile.jpg',
  share: function () {
    var link = (typeof shareLink === 'function') ? shareLink() : (window.location.origin + '/');
    return [
      '32 DAYS TO ELECTION — NDC AGENTS READY: PROTECT EVERY VOTE',
      '',
      'The Nigeria Democratic Congress has completed 100% submission of polling agents to INEC. A party less than a year old has organised nationwide. Training starts this December.',
      'Read: https://pmnewsnigeria.com/2026/12/15/2027-ndc-completes-submission-of-party-agents-to-inec/',
      '',
      'Pair the national readiness with Oluwadara Kehinde (Akan)’s people-centred agenda for Yewa North / Imeko-Afon:',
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
      '#OKisOkay #NDC2027 #YewaNorth #ImekoAfon #PeterObi #NewNigeria #32Days #ProtectEveryVote #AgentsReady'
    ].join('\n');
  }
};
