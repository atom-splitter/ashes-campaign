globalThis.journalContent ??= {};
globalThis.journalContent["sessions"] = [
  {
    "id": "session-2",
    "number": 2,
    "title": "A Signal after Sundown",
    "date": "19 October 2287",
    "sample": true,
    "tracker": {
      "elapsedGameTime": "The party stayed at camp until after dark.",
      "location": "Waypost Camp",
      "majorEvents": [
        "At Waypost Camp, the party repaired the well handle and stayed to listen as Mara Vale tuned an old receiver. Three bursts of static broke into a steady tone just after dark.",
        "Mara pointed out the service road to Slate Relay. The party decided to rest at camp and take the road at first light."
      ],
      "npcs": "Mara Vale, the camp mechanic",
      "questsAndClues": [
        "The well repair is complete. The party plans to trace the repeating signal.",
        "Slate Relay is uphill from camp, beyond the old service gate. The signal repeated at regular intervals.",
        "Who is sending the signal? Can the service gate still be opened?"
      ],
      "capsRewardsGear": "Used a replacement pin to fix the well handle.",
      "nextSessionSetup": "Leave Waypost Camp at first light and follow the service road to Slate Relay."
    }
  },
  {
    "id": "session-1",
    "number": 1,
    "title": "Water at Waypost",
    "sample": true,
    "tracker": {
      "location": "Waypost Camp",
      "majorEvents": "The party reached Waypost Camp and traded spare fittings for a place by the fire. Mara showed them the broken well handle and asked for help.",
      "npcs": "Mara Vale, the camp mechanic",
      "questsAndClues": [
        "Mara asked the party to help repair the well. The camp has a working receiver.",
        "When did the last traveler come down from the relay?"
      ],
      "capsRewardsGear": "Traded spare fittings for a place by the fire.",
      "nextSessionSetup": "Pick up at Waypost Camp with Mara’s request to fix the well."
    }
  }
];
