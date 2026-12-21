/* ==========================================================================
   HKDSE ICT Core D – Python Practice Platform
   Pure Vanilla JS + Pyodide + Monaco Editor + localStorage
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. CONSTANTS, STORAGE KEYS & ALLOWED TOPICS
  // --------------------------------------------------------------------------
  const STORAGE_KEY = 'hkdse_ict_core_d_platform_v1';
  const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/';
  const MONACO_BASE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.58.0/min';
  const ALLOWED_TOPICS = ['1D Lists', 'For Loops', 'While Loops', 'Combined'];
  const SCHOOL_EMAIL_REGEX = /^[^@\s]+@ghs\.edu\.hk$/i;
  const ALLOWED_TEACHER_EMAILS = [
    'chkv@ghs.edu.hk',
    'ngad@ghs.edu.hk',
    'yamk@ghs.edu.hk',
    'chbs@ghs.edu.hk',
    'mab@ghs.edu.hk',
    'fio@ghs.edu.hk'
  ];
  // Optional: Paste your Google OAuth 2.0 Web Client ID here to enforce real Google Sign-In (@ghs.edu.hk)
  const DEFAULT_GOOGLE_CLIENT_ID = '';
  const DEFAULT_GITHUB_REPO = 'chkv-design/chkv-HKDSE-Python';
  // Firebase Web config (public client identifiers; strict security enforced by Firestore Security Rules)
  const DEFAULT_FIREBASE_CONFIG = {
    projectId: 'hkdse-ict-python',
    apiKey: 'AIzaSyArlRGTYFrpURcp75I19IN92D3lqpvCJ-I'
  };
  // Optional: Paste your deployed Google Apps Script Web App (/exec) URL here as an alternative
  const DEFAULT_GRADEBOOK_SYNC_URL = '';
  const LEGACY_TEACHER_PASSCODE_HASH = '403b5dfce97a87f0b75398c297f032f65c88fd616096fd25b9e4acbc28f09124';
  // SHA-256 of teacher passcode
  const DEFAULT_TEACHER_PASSCODE_HASH = 'ec6cabfaa340a93b512beef012a9cf5b46e7da6c56c5c23cb45f0e2da834860c';

  // --------------------------------------------------------------------------
  // 2. BUILT-IN STARTER QUESTIONS (Strictly HKDSE ICT Compulsory Part D)
  // --------------------------------------------------------------------------
  function getStarterQuestions() {
    return [
      {
        id: 'starter-1-list-stats',
        title: 'SBA Mark Analyser (List Statistics)',
        topic: '1D Lists',
        status: 'Published',
        isStarter: true,
        description:
          'A Hong Kong S5 ICT teacher wants to analyse students\' School-Based Assessment (SBA) marks (integers from 0 to 100) for a class.\n\n' +
          'Write a Python program that reads n (the number of students, where n >= 1), followed by n integer marks (one per line) into a 1D list.\n\n' +
          'Traverse the list using a loop and calculate:\n' +
          '1. The highest mark (Max)\n' +
          '2. The lowest mark (Min)\n' +
          '3. The class average mark (Average), formatted to 2 decimal places\n' +
          '4. The number of students who passed (Pass, mark >= 50)',
        input_spec:
          'Line 1: An integer n (1 <= n <= 50), the number of marks.\n' +
          'Next n lines: Each line contains one integer mark (0 <= mark <= 100).\n' +
          'Note: Use input() without prompt strings.',
        output_spec:
          'Print exactly 4 lines in the following format:\n' +
          'Max: <highest_mark>\n' +
          'Min: <lowest_mark>\n' +
          'Average: <average_to_2_dp>\n' +
          'Pass: <pass_count>',
        sample_input: '5\n78\n45\n92\n50\n65',
        sample_output: 'Max: 92\nMin: 45\nAverage: 66.00\nPass: 4',
        starter_code:
          '# HKDSE ICT Core D - SBA Mark Analyser\n' +
          '# Read the number of students\n' +
          'n = int(input())\n\n' +
          '# Read n marks into a 1D list\n' +
          'marks = []\n' +
          'for i in range(n):\n' +
          '    m = int(input())\n' +
          '    marks.append(m)\n\n' +
          '# TODO: Initialize highest, lowest, total, and pass_count\n' +
          '# Traverse the list with a for loop and update the statistics\n\n\n' +
          '# Print the results in the required format:\n' +
          '# print("Max:", highest)\n' +
          '# print("Min:", lowest)\n' +
          '# print(f"Average: {average:.2f}")\n' +
          '# print("Pass:", pass_count)\n',
        solution_code:
          '# HKDSE ICT Core D - SBA Mark Analyser (Model Solution)\n' +
          'n = int(input())\n\n' +
          'marks = []\n' +
          'for i in range(n):\n' +
          '    marks.append(int(input()))\n\n' +
          'highest = marks[0]\n' +
          'lowest = marks[0]\n' +
          'total = 0\n' +
          'pass_count = 0\n\n' +
          'for m in marks:\n' +
          '    if m > highest:\n' +
          '        highest = m\n' +
          '    if m < lowest:\n' +
          '        lowest = m\n' +
          '    total += m\n' +
          '    if m >= 50:\n' +
          '        pass_count += 1\n\n' +
          'average = total / n\n' +
          'print("Max:", highest)\n' +
          'print("Min:", lowest)\n' +
          'print(f"Average: {average:.2f}")\n' +
          'print("Pass:", pass_count)\n',
        test_cases: [
          {
            input: '5\n78\n45\n92\n50\n65',
            expected_output: 'Max: 92\nMin: 45\nAverage: 66.00\nPass: 4',
            is_hidden: false
          },
          {
            input: '3\n12\n49\n30',
            expected_output: 'Max: 49\nMin: 12\nAverage: 30.33\nPass: 0',
            is_hidden: false
          },
          {
            input: '1\n88',
            expected_output: 'Max: 88\nMin: 88\nAverage: 88.00\nPass: 1',
            is_hidden: false
          },
          {
            input: '4\n0\n100\n50\n49',
            expected_output: 'Max: 100\nMin: 0\nAverage: 49.75\nPass: 2',
            is_hidden: true
          },
          {
            input: '6\n75\n75\n75\n75\n75\n75',
            expected_output: 'Max: 75\nMin: 75\nAverage: 75.00\nPass: 6',
            is_hidden: true
          }
        ]
      },
      {
        id: 'starter-2-linear-search',
        title: 'School Library Book Code Search',
        topic: 'For Loops',
        status: 'Published',
        isStarter: true,
        description:
          'At Bauhinia Secondary School, the library stores book shelf codes (e.g. ICT01, ENG12) in a 1D list in order of arrival.\n\n' +
          'Write a Python program using linear search to:\n' +
          '1. Read n (1 <= n <= 50) and n book code strings into a list.\n' +
          '2. Read a target book code.\n' +
          '3. Search the list from start to end using a for loop to find:\n' +
          '   - The 1-based position of the FIRST occurrence of target\n' +
          '   - The total number of copies matching target',
        input_spec:
          'Line 1: An integer n (1 <= n <= 50).\n' +
          'Next n lines: One book code string per line.\n' +
          'Last line: The target book code string.\n' +
          'Note: Use input().strip() without prompt strings.',
        output_spec:
          'If target is found at least once:\n' +
          'Found at position: <1-based_index>\n' +
          'Count: <occurrences>\n\n' +
          'If target is not found:\n' +
          'Not found\n' +
          'Count: 0',
        sample_input: '6\nICT01\nMATH05\nICT01\nENG08\nICT01\nBIO03\nICT01',
        sample_output: 'Found at position: 1\nCount: 3',
        starter_code:
          '# HKDSE ICT Core D - School Library Book Code Search\n' +
          'n = int(input())\n\n' +
          'books = []\n' +
          'for i in range(n):\n' +
          '    books.append(input().strip())\n\n' +
          'target = input().strip()\n\n' +
          '# TODO: Perform a linear search using a for loop\n' +
          '# Track first_pos (e.g. -1 if not found) and count (0 initially)\n\n\n' +
          '# TODO: Print the result according to the output specification\n',
        solution_code:
          '# HKDSE ICT Core D - School Library Book Code Search (Model Solution)\n' +
          'n = int(input())\n\n' +
          'books = []\n' +
          'for i in range(n):\n' +
          '    books.append(input().strip())\n\n' +
          'target = input().strip()\n\n' +
          'first_pos = -1\n' +
          'count = 0\n\n' +
          'for i in range(n):\n' +
          '    if books[i] == target:\n' +
          '        if first_pos == -1:\n' +
          '            first_pos = i + 1\n' +
          '        count += 1\n\n' +
          'if first_pos != -1:\n' +
          '    print("Found at position:", first_pos)\n' +
          'else:\n' +
          '    print("Not found")\n' +
          'print("Count:", count)\n',
        test_cases: [
          {
            input: '6\nICT01\nMATH05\nICT01\nENG08\nICT01\nBIO03\nICT01',
            expected_output: 'Found at position: 1\nCount: 3',
            is_hidden: false
          },
          {
            input: '4\nPHY01\nCHEM02\nICT09\nGEO04\nICT09',
            expected_output: 'Found at position: 3\nCount: 1',
            is_hidden: false
          },
          {
            input: '3\nA1\nB2\nC3\nD4',
            expected_output: 'Not found\nCount: 0',
            is_hidden: false
          },
          {
            input: '5\nX1\nX2\nX3\nX4\nX5\nX5',
            expected_output: 'Found at position: 5\nCount: 1',
            is_hidden: true
          },
          {
            input: '1\nLIB99\nLIB99',
            expected_output: 'Found at position: 1\nCount: 1',
            is_hidden: true
          }
        ]
      },
      {
        id: 'starter-3-while-sentinel',
        title: 'Tuck Shop Smart Card Top-Up Validator',
        topic: 'While Loops',
        status: 'Published',
        isStarter: true,
        description:
          'At a Hong Kong secondary school tuck shop, students can top up their smart card balance. Each valid top-up amount must be an integer between $10 and $500 inclusive.\n\n' +
          'A cashier enters top-up amounts one by one and enters -1 (the sentinel value) to end the session.\n\n' +
          'Write a Python program using a sentinel-controlled while loop:\n' +
          '- Stop immediately when -1 is entered (do not count -1 as valid or invalid).\n' +
          '- If 10 <= amount <= 500, add it to total and increment valid_count.\n' +
          '- Otherwise, print "Invalid amount" and increment invalid_count.\n' +
          '- After -1 is read, print the summary.',
        input_spec:
          'Multiple lines, each containing one integer.\n' +
          'The sequence always ends with -1 on its own line.\n' +
          'Note: Use input() without prompt strings.',
        output_spec:
          'Print "Invalid amount" on a new line each time an invalid amount is entered.\n' +
          'After -1 is read, print 3 summary lines:\n' +
          'Valid transactions: <valid_count>\n' +
          'Invalid attempts: <invalid_count>\n' +
          'Total amount: <total>',
        sample_input: '50\n5\n100\n600\n20\n-1',
        sample_output: 'Invalid amount\nInvalid amount\nValid transactions: 3\nInvalid attempts: 2\nTotal amount: 170',
        starter_code:
          '# HKDSE ICT Core D - Tuck Shop Smart Card Top-Up Validator\n' +
          'valid_count = 0\n' +
          'invalid_count = 0\n' +
          'total = 0\n\n' +
          'amount = int(input())\n\n' +
          '# TODO: Complete the sentinel-controlled while loop\n' +
          'while amount != -1:\n' +
          '    # Check if 10 <= amount <= 500\n' +
          '    \n' +
          '    # Read the next amount before the next iteration\n' +
          '    amount = int(input())\n\n' +
          'print("Valid transactions:", valid_count)\n' +
          'print("Invalid attempts:", invalid_count)\n' +
          'print("Total amount:", total)\n',
        solution_code:
          '# HKDSE ICT Core D - Tuck Shop Smart Card Top-Up Validator (Model Solution)\n' +
          'valid_count = 0\n' +
          'invalid_count = 0\n' +
          'total = 0\n\n' +
          'amount = int(input())\n\n' +
          'while amount != -1:\n' +
          '    if 10 <= amount <= 500:\n' +
          '        valid_count += 1\n' +
          '        total += amount\n' +
          '    else:\n' +
          '        print("Invalid amount")\n' +
          '        invalid_count += 1\n' +
          '    amount = int(input())\n\n' +
          'print("Valid transactions:", valid_count)\n' +
          'print("Invalid attempts:", invalid_count)\n' +
          'print("Total amount:", total)\n',
        test_cases: [
          {
            input: '50\n5\n100\n600\n20\n-1',
            expected_output: 'Invalid amount\nInvalid amount\nValid transactions: 3\nInvalid attempts: 2\nTotal amount: 170',
            is_hidden: false
          },
          {
            input: '-1',
            expected_output: 'Valid transactions: 0\nInvalid attempts: 0\nTotal amount: 0',
            is_hidden: false
          },
          {
            input: '10\n500\n9\n501\n0\n-5\n-1',
            expected_output: 'Invalid amount\nInvalid amount\nInvalid amount\nInvalid amount\nValid transactions: 2\nInvalid attempts: 4\nTotal amount: 510',
            is_hidden: false
          },
          {
            input: '100\n200\n300\n-1',
            expected_output: 'Valid transactions: 3\nInvalid attempts: 0\nTotal amount: 600',
            is_hidden: true
          },
          {
            input: '-10\n0\n999\n-1',
            expected_output: 'Invalid amount\nInvalid amount\nInvalid amount\nValid transactions: 0\nInvalid attempts: 3\nTotal amount: 0',
            is_hidden: true
          }
        ]
      }
    ];
  }

  // --------------------------------------------------------------------------
  // 3. BUILT-IN OFFLINE AI QUESTION BANK (MOCK GENERATOR)
  //    Strictly adheres to HKDSE ICT Core D & the required JSON schema.
  // --------------------------------------------------------------------------
  const MOCK_AI_QUESTION_BANK = [
    {
      title: 'MTR Station Daily Passenger Counter',
      topic: '1D Lists',
      description:
        'An MTR station records the number of passengers entering Gate A for n consecutive days in a 1D list.\n\n' +
        'Write a Python program to read n (n >= 1) and the n integer passenger counts, then calculate:\n' +
        '1. Total passengers across all days\n' +
        '2. Average daily passengers (rounded to 1 decimal place)\n' +
        '3. How many days had passenger counts strictly greater than the average',
      input_spec:
        'Line 1: Integer n (1 <= n <= 31).\n' +
        'Next n lines: One non-negative integer per line.',
      output_spec:
        'Total: <total>\nAverage: <avg_1_dp>\nAbove average days: <count>',
      sample_input: '4\n1200\n1500\n900\n1600',
      sample_output: 'Total: 5200\nAverage: 1300.0\nAbove average days: 2',
      starter_code:
        '# MTR Station Daily Passenger Counter\n' +
        'n = int(input())\n' +
        'counts = []\n' +
        'for i in range(n):\n' +
        '    counts.append(int(input()))\n\n' +
        '# TODO: Compute total, average, and days strictly above average\n',
      solution_code:
        '# MTR Station Daily Passenger Counter (Model Solution)\n' +
        'n = int(input())\n' +
        'counts = []\n' +
        'total = 0\n' +
        'for i in range(n):\n' +
        '    c = int(input())\n' +
        '    counts.append(c)\n' +
        '    total += c\n\n' +
        'avg = total / n\n' +
        'above = 0\n' +
        'for c in counts:\n' +
        '    if c > avg:\n' +
        '        above += 1\n\n' +
        'print("Total:", total)\n' +
        'print(f"Average: {avg:.1f}")\n' +
        'print("Above average days:", above)\n',
      test_cases: [
        { input: '4\n1200\n1500\n900\n1600', expected_output: 'Total: 5200\nAverage: 1300.0\nAbove average days: 2', is_hidden: false },
        { input: '3\n500\n500\n500', expected_output: 'Total: 1500\nAverage: 500.0\nAbove average days: 0', is_hidden: false },
        { input: '1\n850', expected_output: 'Total: 850\nAverage: 850.0\nAbove average days: 0', is_hidden: false },
        { input: '5\n100\n200\n300\n400\n505', expected_output: 'Total: 1505\nAverage: 301.0\nAbove average days: 2', is_hidden: true }
      ]
    },
    {
      title: 'Class Height Range & Tall Squad',
      topic: '1D Lists',
      description:
        'A PE teacher at a Hong Kong secondary school records the heights (in cm) of n students in a 1D list.\n\n' +
        'Write a program to find the tallest height, shortest height, height range (tallest - shortest), and the number of students who are at least 170 cm tall.',
      input_spec:
        'Line 1: Integer n (1 <= n <= 40).\n' +
        'Next n lines: Integer heights in cm.',
      output_spec:
        'Tallest: <max>\nShortest: <min>\nRange: <max - min>\n170cm or above: <count>',
      sample_input: '5\n162\n175\n158\n170\n168',
      sample_output: 'Tallest: 175\nShortest: 158\nRange: 17\n170cm or above: 2',
      starter_code:
        '# Class Height Range & Tall Squad\n' +
        'n = int(input())\n' +
        'heights = []\n' +
        'for i in range(n):\n' +
        '    heights.append(int(input()))\n\n' +
        '# TODO: Traverse heights list without built-in shortcuts if practicing logic\n',
      solution_code:
        '# Class Height Range & Tall Squad (Model Solution)\n' +
        'n = int(input())\n' +
        'heights = []\n' +
        'for i in range(n):\n' +
        '    heights.append(int(input()))\n\n' +
        'tallest = heights[0]\n' +
        'shortest = heights[0]\n' +
        'tall_count = 0\n' +
        'for h in heights:\n' +
        '    if h > tallest:\n' +
        '        tallest = h\n' +
        '    if h < shortest:\n' +
        '        shortest = h\n' +
        '    if h >= 170:\n' +
        '        tall_count += 1\n\n' +
        'print("Tallest:", tallest)\n' +
        'print("Shortest:", shortest)\n' +
        'print("Range:", tallest - shortest)\n' +
        'print("170cm or above:", tall_count)\n',
      test_cases: [
        { input: '5\n162\n175\n158\n170\n168', expected_output: 'Tallest: 175\nShortest: 158\nRange: 17\n170cm or above: 2', is_hidden: false },
        { input: '2\n180\n180', expected_output: 'Tallest: 180\nShortest: 180\nRange: 0\n170cm or above: 2', is_hidden: false },
        { input: '3\n150\n160\n169', expected_output: 'Tallest: 169\nShortest: 150\nRange: 19\n170cm or above: 0', is_hidden: true },
        { input: '1\n170', expected_output: 'Tallest: 170\nShortest: 170\nRange: 0\n170cm or above: 1', is_hidden: true }
      ]
    },
    {
      title: 'School Portal Password Strength Checker',
      topic: 'For Loops',
      description:
        'The school IT team wants to check if a student\'s new eClass password is strong.\n\n' +
        'Read a password string (no spaces). Use a for loop to count how many uppercase letters (A-Z), lowercase letters (a-z), and digits (0-9) it contains.\n\n' +
        'A password is "Strong" if its length is at least 8 AND it contains at least 1 uppercase letter, at least 1 lowercase letter, and at least 1 digit. Otherwise, it is "Weak".',
      input_spec: 'A single line containing a password string.',
      output_spec:
        'Upper: <upper_count>\nLower: <lower_count>\nDigits: <digit_count>\nStatus: <Strong or Weak>',
      sample_input: 'Hkdse2026',
      sample_output: 'Upper: 1\nLower: 4\nDigits: 4\nStatus: Strong',
      starter_code:
        '# School Portal Password Strength Checker\n' +
        'pw = input().strip()\n' +
        'upper = 0\n' +
        'lower = 0\n' +
        'digits = 0\n\n' +
        '# TODO: Loop over each character in pw using a for loop\n' +
        'for ch in pw:\n' +
        '    pass\n\n' +
        '# TODO: Print counts and Status: Strong or Weak\n',
      solution_code:
        '# School Portal Password Strength Checker (Model Solution)\n' +
        'pw = input().strip()\n' +
        'upper = 0\n' +
        'lower = 0\n' +
        'digits = 0\n\n' +
        'for ch in pw:\n' +
        '    if "A" <= ch <= "Z":\n' +
        '        upper += 1\n' +
        '    elif "a" <= ch <= "z":\n' +
        '        lower += 1\n' +
        '    elif "0" <= ch <= "9":\n' +
        '        digits += 1\n\n' +
        'print("Upper:", upper)\n' +
        'print("Lower:", lower)\n' +
        'print("Digits:", digits)\n' +
        'if len(pw) >= 8 and upper >= 1 and lower >= 1 and digits >= 1:\n' +
        '    print("Status: Strong")\n' +
        'else:\n' +
        '    print("Status: Weak")\n',
      test_cases: [
        { input: 'Hkdse2026', expected_output: 'Upper: 1\nLower: 4\nDigits: 4\nStatus: Strong', is_hidden: false },
        { input: 'Ab12345', expected_output: 'Upper: 1\nLower: 1\nDigits: 5\nStatus: Weak', is_hidden: false },
        { input: 'ictcore2026', expected_output: 'Upper: 0\nLower: 7\nDigits: 4\nStatus: Weak', is_hidden: false },
        { input: 'PassWord99!', expected_output: 'Upper: 2\nLower: 6\nDigits: 2\nStatus: Strong', is_hidden: true },
        { input: 'ABCDEF123', expected_output: 'Upper: 6\nLower: 0\nDigits: 3\nStatus: Weak', is_hidden: true }
      ]
    },
    {
      title: 'English Essay Vowel & Word-Space Counter',
      topic: 'For Loops',
      description:
        'An English teacher wants a simple text analyser for short student sentences.\n\n' +
        'Read one line of text. Using a for loop over the string characters:\n' +
        '1. Count the number of vowels (A, E, I, O, U, case-insensitive)\n' +
        '2. Count the number of space characters (" ")\n' +
        '3. Output the reversed string using string slicing or a for loop.',
      input_spec: 'Line 1: A non-empty string.',
      output_spec:
        'Length: <len>\nVowels: <vowel_count>\nSpaces: <space_count>\nReversed: <reversed_string>',
      sample_input: 'ICT is Fun',
      sample_output: 'Length: 10\nVowels: 3\nSpaces: 2\nReversed: nuF si TCI',
      starter_code:
        '# English Essay Vowel & Space Counter\n' +
        'text = input()\n\n' +
        '# TODO: Use a for loop to count vowels and spaces, and build reversed text\n',
      solution_code:
        '# English Essay Vowel & Space Counter (Model Solution)\n' +
        'text = input()\n' +
        'vowels = 0\n' +
        'spaces = 0\n' +
        'rev = ""\n\n' +
        'for ch in text:\n' +
        '    if ch in "AEIOUaeiou":\n' +
        '        vowels += 1\n' +
        '    if ch == " ":\n' +
        '        spaces += 1\n' +
        '    rev = ch + rev\n\n' +
        'print("Length:", len(text))\n' +
        'print("Vowels:", vowels)\n' +
        'print("Spaces:", spaces)\n' +
        'print("Reversed:", rev)\n',
      test_cases: [
        { input: 'ICT is Fun', expected_output: 'Length: 10\nVowels: 3\nSpaces: 2\nReversed: nuF si TCI', is_hidden: false },
        { input: 'Python', expected_output: 'Length: 6\nVowels: 1\nSpaces: 0\nReversed: nohtyP', is_hidden: false },
        { input: 'AEIOU aeiou', expected_output: 'Length: 11\nVowels: 10\nSpaces: 1\nReversed: uoiea UOIEA', is_hidden: true },
        { input: 'xyz', expected_output: 'Length: 3\nVowels: 0\nSpaces: 0\nReversed: zyx', is_hidden: true }
      ]
    },
    {
      title: 'Reading Challenge Progress Tracker',
      topic: 'While Loops',
      description:
        'A student joins the school "Read 100 Pages" challenge with a target of T pages.\n\n' +
        'Each day, the student enters the number of pages read (a positive integer). If the student enters 0, they stop early. Once total pages >= T, the challenge ends immediately (do not read further lines).\n\n' +
        'Print the number of reading days recorded, total pages read, and "Target Reached" if total >= T, else "Incomplete".',
      input_spec:
        'Line 1: Integer target T (T >= 1).\n' +
        'Subsequent lines: Integer pages read each day (0 to stop early).',
      output_spec:
        'Days: <days>\nTotal pages: <total>\nResult: <Target Reached or Incomplete>',
      sample_input: '100\n30\n45\n40',
      sample_output: 'Days: 3\nTotal pages: 115\nResult: Target Reached',
      starter_code:
        '# Reading Challenge Progress Tracker\n' +
        'target = int(input())\n' +
        'total = 0\n' +
        'days = 0\n\n' +
        '# TODO: Use a while loop that stops when total >= target or input is 0\n',
      solution_code:
        '# Reading Challenge Progress Tracker (Model Solution)\n' +
        'target = int(input())\n' +
        'total = 0\n' +
        'days = 0\n\n' +
        'while total < target:\n' +
        '    pages = int(input())\n' +
        '    if pages == 0:\n' +
        '        break\n' +
        '    total += pages\n' +
        '    days += 1\n\n' +
        'print("Days:", days)\n' +
        'print("Total pages:", total)\n' +
        'if total >= target:\n' +
        '    print("Result: Target Reached")\n' +
        'else:\n' +
        '    print("Result: Incomplete")\n',
      test_cases: [
        { input: '100\n30\n45\n40', expected_output: 'Days: 3\nTotal pages: 115\nResult: Target Reached', is_hidden: false },
        { input: '100\n25\n20\n0', expected_output: 'Days: 2\nTotal pages: 45\nResult: Incomplete', is_hidden: false },
        { input: '50\n50', expected_output: 'Days: 1\nTotal pages: 50\nResult: Target Reached', is_hidden: false },
        { input: '60\n0', expected_output: 'Days: 0\nTotal pages: 0\nResult: Incomplete', is_hidden: true }
      ]
    },
    {
      title: 'Campus Locker PIN Lockout Simulator',
      topic: 'While Loops',
      description:
        'A digital school locker has a preset 4-digit PIN string. A student gets at most 3 attempts to enter the correct PIN.\n\n' +
        'Read the preset PIN on line 1, then read PIN attempts in a while loop until either the student enters the matching PIN or 3 wrong attempts have been used.\n\n' +
        'Print "Wrong PIN" for each incorrect attempt, then print either "Access Granted" or "Account Locked", along with total attempts used.',
      input_spec:
        'Line 1: Correct 4-digit PIN string.\n' +
        'Next 1 to 3 lines: Student PIN attempt strings.',
      output_spec:
        'Print "Wrong PIN" for each incorrect guess.\n' +
        'Then print:\n' +
        'Status: <Access Granted or Account Locked>\n' +
        'Attempts: <attempts_used>',
      sample_input: '2468\n1111\n2468',
      sample_output: 'Wrong PIN\nStatus: Access Granted\nAttempts: 2',
      starter_code:
        '# Campus Locker PIN Lockout Simulator\n' +
        'correct_pin = input().strip()\n' +
        'attempts = 0\n' +
        'unlocked = False\n\n' +
        '# TODO: Use a while loop (attempts < 3 and not unlocked)\n',
      solution_code:
        '# Campus Locker PIN Lockout Simulator (Model Solution)\n' +
        'correct_pin = input().strip()\n' +
        'attempts = 0\n' +
        'unlocked = False\n\n' +
        'while attempts < 3 and not unlocked:\n' +
        '    guess = input().strip()\n' +
        '    attempts += 1\n' +
        '    if guess == correct_pin:\n' +
        '        unlocked = True\n' +
        '    else:\n' +
        '        print("Wrong PIN")\n\n' +
        'if unlocked:\n' +
        '    print("Status: Access Granted")\n' +
        'else:\n' +
        '    print("Status: Account Locked")\n' +
        'print("Attempts:", attempts)\n',
      test_cases: [
        { input: '2468\n1111\n2468', expected_output: 'Wrong PIN\nStatus: Access Granted\nAttempts: 2', is_hidden: false },
        { input: '1357\n1357', expected_output: 'Status: Access Granted\nAttempts: 1', is_hidden: false },
        { input: '9999\n1000\n2000\n3000', expected_output: 'Wrong PIN\nWrong PIN\nWrong PIN\nStatus: Account Locked\nAttempts: 3', is_hidden: false },
        { input: '0000\n1234\n5678\n0000', expected_output: 'Wrong PIN\nWrong PIN\nStatus: Access Granted\nAttempts: 3', is_hidden: true }
      ]
    },
    {
      title: 'Sports Day 100m Sprint Leaderboard',
      topic: 'Combined',
      description:
        'During Annual Sports Day, n runners complete the 100m dash. Store the runner names in one 1D list and their finishing times (in seconds, floats) in a parallel 1D list.\n\n' +
        'Write a Python program to find:\n' +
        '1. The fastest (minimum) time and the winner\'s name\n' +
        '2. The number of runners who finished strictly under 13.0 seconds.',
      input_spec:
        'Line 1: Integer n (1 <= n <= 30).\n' +
        'Next n pairs of lines: runner name (string) followed by time in seconds (float).',
      output_spec:
        'Winner: <name>\nBest time: <time_2_dp>\nSub-13s runners: <count>',
      sample_input: '3\nAlex\n13.45\nBen\n12.10\nChris\n12.85',
      sample_output: 'Winner: Ben\nBest time: 12.10\nSub-13s runners: 2',
      starter_code:
        '# Sports Day 100m Sprint Leaderboard\n' +
        'n = int(input())\n' +
        'names = []\n' +
        'times = []\n\n' +
        'for i in range(n):\n' +
        '    names.append(input().strip())\n' +
        '    times.append(float(input()))\n\n' +
        '# TODO: Find index of minimum time and count times < 13.0\n',
      solution_code:
        '# Sports Day 100m Sprint Leaderboard (Model Solution)\n' +
        'n = int(input())\n' +
        'names = []\n' +
        'times = []\n\n' +
        'for i in range(n):\n' +
        '    names.append(input().strip())\n' +
        '    times.append(float(input()))\n\n' +
        'best_idx = 0\n' +
        'sub_13 = 0\n' +
        'for i in range(n):\n' +
        '    if times[i] < times[best_idx]:\n' +
        '        best_idx = i\n' +
        '    if times[i] < 13.0:\n' +
        '        sub_13 += 1\n\n' +
        'print("Winner:", names[best_idx])\n' +
        'print(f"Best time: {times[best_idx]:.2f}")\n' +
        'print("Sub-13s runners:", sub_13)\n',
      test_cases: [
        { input: '3\nAlex\n13.45\nBen\n12.10\nChris\n12.85', expected_output: 'Winner: Ben\nBest time: 12.10\nSub-13s runners: 2', is_hidden: false },
        { input: '2\nDoris\n14.00\nElla\n13.00', expected_output: 'Winner: Ella\nBest time: 13.00\nSub-13s runners: 0', is_hidden: false },
        { input: '1\nKen\n11.95', expected_output: 'Winner: Ken\nBest time: 11.95\nSub-13s runners: 1', is_hidden: true },
        { input: '4\nA\n12.5\nB\n12.2\nC\n12.2\nD\n15.0', expected_output: 'Winner: B\nBest time: 12.20\nSub-13s runners: 3', is_hidden: true }
      ]
    },
    {
      title: 'Weather Station Temperature Alert',
      topic: 'Combined',
      description:
        'A school weather station records daily temperatures (integers in °C) until the sentinel value -999 is entered.\n\n' +
        '1. Use a while loop to read inputs until -999.\n' +
        '2. Valid Hong Kong sensor readings must be between -10 and 45 inclusive. If a reading is out of range, print "Ignored" and do not add it to the list.\n' +
        '3. Otherwise, append it to a 1D list.\n' +
        '4. After -999, if no valid readings exist, print "No data". Otherwise, use a for loop to find the highest temperature and count "Very Hot" days (temp >= 33).',
      input_spec:
        'Multiple lines of integers ending with -999.',
      output_spec:
        'Print "Ignored" for each out-of-range reading.\n' +
        'Then either print "No data" OR:\n' +
        'Valid days: <count>\nHighest temp: <max>\nVery hot days: <hot_count>',
      sample_input: '34\n50\n29\n33\n-999',
      sample_output: 'Ignored\nValid days: 3\nHighest temp: 34\nVery hot days: 2',
      starter_code:
        '# Weather Station Temperature Alert\n' +
        'temps = []\n' +
        't = int(input())\n\n' +
        '# TODO: Sentinel while loop (-999 stops)\n' +
        'while t != -999:\n' +
        '    pass\n\n' +
        '# TODO: Handle empty list or compute stats with a for loop\n',
      solution_code:
        '# Weather Station Temperature Alert (Model Solution)\n' +
        'temps = []\n' +
        't = int(input())\n\n' +
        'while t != -999:\n' +
        '    if -10 <= t <= 45:\n' +
        '        temps.append(t)\n' +
        '    else:\n' +
        '        print("Ignored")\n' +
        '    t = int(input())\n\n' +
        'if len(temps) == 0:\n' +
        '    print("No data")\n' +
        'else:\n' +
        '    highest = temps[0]\n' +
        '    hot_days = 0\n' +
        '    for val in temps:\n' +
        '        if val > highest:\n' +
        '            highest = val\n' +
        '        if val >= 33:\n' +
        '            hot_days += 1\n' +
        '    print("Valid days:", len(temps))\n' +
        '    print("Highest temp:", highest)\n' +
        '    print("Very hot days:", hot_days)\n',
      test_cases: [
        { input: '34\n50\n29\n33\n-999', expected_output: 'Ignored\nValid days: 3\nHighest temp: 34\nVery hot days: 2', is_hidden: false },
        { input: '100\n-20\n-999', expected_output: 'Ignored\nIgnored\nNo data', is_hidden: false },
        { input: '-999', expected_output: 'No data', is_hidden: false },
        { input: '-10\n45\n32\n33\n-999', expected_output: 'Valid days: 4\nHighest temp: 45\nVery hot days: 2', is_hidden: true }
      ]
    }
  ];

  // --------------------------------------------------------------------------
  // 4. APPLICATION STATE & PERSISTENCE (localStorage)
  // --------------------------------------------------------------------------
  const DEFAULT_STATE = () => ({
    version: 1,
    role: 'student', // 'student' | 'teacher'
    session: null, // { role, email, name, studentClass, classNo, verifiedByGoogle }
    studentSection: 'teacher', // 'teacher' (Part 1: Teacher's Questions) | 'ai' (Part 2: AI Self-Practice)
    aiSubSection: 'mine', // 'mine' (Student's own AI) | 'teacher' (Teacher-posted AI Self-Practice)
    activeQuestionId: 'starter-1-list-stats',
    activeAiQuestionId: null,
    activeAiTeacherQuestionId: null,
    activeTeacherQuestionId: 'starter-1-list-stats',
    teacherSourceFilter: 'ALL', // 'ALL' | 'teacher' | 'ai_teacher'
    teacherTab: 'questions', // 'questions' | 'gradebook'
    studentTopicFilter: 'All',
    questions: getStarterQuestions().map((q) => ({ ...q, source: 'teacher' })),
    drafts: {}, // { [questionId]: pythonCode }
    gradebook: [], // [{ id, studentName, studentClass, classNo, studentEmail, questionId, questionTitle, score, passed, total, timestamp, code, results }]
    lastStudent: { name: '', bigClass: '', bigClassNo: '', smallClass: '', smallClassNo: '' },
    aiConfig: { endpoint: '', apiKey: '', model: '' },
    authConfig: {
      googleClientId: DEFAULT_GOOGLE_CLIENT_ID,
      teacherPasscodeHash: DEFAULT_TEACHER_PASSCODE_HASH,
      githubRepo: DEFAULT_GITHUB_REPO,
      githubToken: '',
      dbProvider: DEFAULT_GRADEBOOK_SYNC_URL && !DEFAULT_FIREBASE_CONFIG.projectId ? 'apps_script' : 'firebase',
      firebaseProjectId: DEFAULT_FIREBASE_CONFIG.projectId,
      firebaseApiKey: DEFAULT_FIREBASE_CONFIG.apiKey,
      firebaseTeacherEmail: '',
      firebaseTeacherPassword: '',
      gradebookSyncUrl: DEFAULT_GRADEBOOK_SYNC_URL,
      gradebookTeacherKey: ''
    },
    editorFontSize: 14,
    theme: 'dark' // 'dark' | 'light'
  });

  let state = loadState();
  let pyodide = null;
  let pyodideReady = false;
  let pyodideLoading = false;
  let monacoEditor = null;
  let monacoReady = false;
  let mockBankCursor = 0;
  let isExecutingPython = false;
  let activeConsoleTab = 'run'; // 'run' | 'interactive' | 'results'
  let interactiveSession = { code: '', inputs: [], status: 'idle' };
  let teacherFormDirty = false;
  let teacherEditingDraft = null; // In-progress copy of question being edited in Teacher Mode
  let hasCompletedInitialPackSync = false;
  let isSyncingTeacherPack = false;
  let pendingPackSync = false;
  let lastPackSyncAt = 0;
  let studentAutoSyncTimer = null;
  let teacherGbSyncTimer = null;
  let isSyncingGradebook = false;
  let lastGbSyncAt = 0;
  let gbSortState = { key: 'timestamp', dir: 'desc' };
  let firebaseAuthCache = { email: '', idToken: '', expiresAt: 0 };
  let isPublishingLive = false;
  let pendingLivePublish = null; // { silentIfNoToken: boolean } | null
  const tabSyncChannel =
    typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('hkdse_ict_core_d_sync') : null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE();
      const parsed = JSON.parse(raw);
      const base = DEFAULT_STATE();
      const starterMap = new Map(base.questions.map((q) => [q.id, q.solution_code]));
      const mockMap = new Map(MOCK_AI_QUESTION_BANK.map((q) => [q.title, q.solution_code]));
      const loadedQuestions =
        Array.isArray(parsed.questions) && parsed.questions.length > 0
          ? parsed.questions.map((q) => ({
              ...q,
              source: q.source || 'teacher',
              solution_code:
                q.solution_code ||
                starterMap.get(q.id) ||
                mockMap.get(q.title) ||
                ''
            }))
          : base.questions;

      return {
        ...base,
        ...parsed,
        questions: loadedQuestions,
        gradebook: Array.isArray(parsed.gradebook) ? parsed.gradebook : [],
        drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
        lastStudent: {
          name: parsed.lastStudent?.name || '',
          bigClass: parsed.lastStudent?.bigClass || parsed.lastStudent?.studentClass || '',
          bigClassNo: parsed.lastStudent?.bigClassNo || parsed.lastStudent?.classNo || '',
          smallClass: parsed.lastStudent?.smallClass || '',
          smallClassNo: parsed.lastStudent?.smallClassNo || ''
        },
        aiConfig: parsed.aiConfig || { endpoint: '', apiKey: '', model: '' },
        authConfig: {
          googleClientId: parsed.authConfig?.googleClientId || DEFAULT_GOOGLE_CLIENT_ID,
          teacherPasscodeHash:
            !parsed.authConfig?.teacherPasscodeHash ||
            parsed.authConfig.teacherPasscodeHash === LEGACY_TEACHER_PASSCODE_HASH
              ? DEFAULT_TEACHER_PASSCODE_HASH
              : parsed.authConfig.teacherPasscodeHash,
          githubRepo: parsed.authConfig?.githubRepo || DEFAULT_GITHUB_REPO,
          githubToken: parsed.authConfig?.githubToken || '',
          dbProvider:
            parsed.authConfig?.dbProvider ||
            (parsed.authConfig?.gradebookSyncUrl && !parsed.authConfig?.firebaseProjectId ? 'apps_script' : 'firebase'),
          firebaseProjectId: parsed.authConfig?.firebaseProjectId || DEFAULT_FIREBASE_CONFIG.projectId,
          firebaseApiKey: parsed.authConfig?.firebaseApiKey || DEFAULT_FIREBASE_CONFIG.apiKey,
          firebaseTeacherEmail: parsed.authConfig?.firebaseTeacherEmail || '',
          firebaseTeacherPassword: parsed.authConfig?.firebaseTeacherPassword || '',
          gradebookSyncUrl: parsed.authConfig?.gradebookSyncUrl || DEFAULT_GRADEBOOK_SYNC_URL,
          gradebookTeacherKey: parsed.authConfig?.gradebookTeacherKey || ''
        }
      };
    } catch (err) {
      console.error('Failed to parse saved state from localStorage:', err);
      return DEFAULT_STATE();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Failed to persist state to localStorage:', err);
      showToast('Warning: Could not save to localStorage (storage quota may be full).', 'error');
    }
  }

  // --------------------------------------------------------------------------
  // 5. DOM REFERENCES
  // --------------------------------------------------------------------------
  const el = {
    // Auth Gate & Shell
    authGateScreen: document.getElementById('auth-gate-screen'),
    appShell: document.getElementById('app-shell'),
    btnAuthThemeToggle: document.getElementById('btn-auth-theme-toggle'),
    tabLoginStudent: document.getElementById('tab-login-student'),
    tabLoginTeacher: document.getElementById('tab-login-teacher'),
    formLoginStudent: document.getElementById('form-login-student'),
    formLoginTeacher: document.getElementById('form-login-teacher'),
    googleSigninWrapper: document.getElementById('google-signin-wrapper'),
    googleSigninBtnHost: document.getElementById('google-signin-btn-host'),
    googleVerifiedBadge: document.getElementById('google-verified-badge'),
    loginStudentEmail: document.getElementById('login-student-email'),
    loginStudentName: document.getElementById('login-student-name'),
    loginStudentBigClass: document.getElementById('login-student-big-class'),
    loginStudentBigClassNo: document.getElementById('login-student-big-classno'),
    loginStudentSmallClass: document.getElementById('login-student-small-class'),
    loginStudentSmallClassNo: document.getElementById('login-student-small-classno'),
    loginStudentError: document.getElementById('login-student-error'),
    loginTeacherEmail: document.getElementById('login-teacher-email'),
    loginTeacherPasscode: document.getElementById('login-teacher-passcode'),
    loginTeacherError: document.getElementById('login-teacher-error'),

    pyodidePill: document.getElementById('pyodide-status-pill'),
    pyodideDot: document.getElementById('pyodide-status-dot'),
    pyodideText: document.getElementById('pyodide-status-text'),
    btnRetryPyodide: document.getElementById('btn-retry-pyodide'),

    roleSwitcher: document.getElementById('role-switcher'),
    btnRoleStudent: document.getElementById('btn-role-student'),
    btnRoleTeacher: document.getElementById('btn-role-teacher'),
    studentView: document.getElementById('student-mode-view'),
    teacherView: document.getElementById('teacher-mode-view'),

    btnStudentProfile: document.getElementById('btn-student-profile'),
    studentProfileLabel: document.getElementById('student-profile-label'),
    btnSignOut: document.getElementById('btn-sign-out'),
    teacherDataControls: document.getElementById('teacher-data-controls'),

    btnThemeToggle: document.getElementById('btn-theme-toggle'),
    iconThemeSun: document.getElementById('icon-theme-sun'),
    iconThemeMoon: document.getElementById('icon-theme-moon'),
    themeToggleLabel: document.getElementById('theme-toggle-label'),

    btnExportData: document.getElementById('btn-export-data'),
    inputImportFile: document.getElementById('input-import-file'),
    btnResetAll: document.getElementById('btn-reset-all'),

    aiGeneratorControls: document.getElementById('ai-generator-controls'),
    teacherAiTargetWrap: document.getElementById('teacher-ai-target-wrap'),
    teacherAiTarget: document.getElementById('teacher-ai-target'),
    aiTopicSelect: document.getElementById('ai-topic-select'),
    btnAiGenerate: document.getElementById('btn-ai-generate'),
    btnAiGenerateLabel: document.getElementById('btn-ai-generate-label'),
    aiModeBadge: document.getElementById('ai-mode-badge'),
    btnAiSettings: document.getElementById('btn-ai-settings'),

    // Student Mode (2 Parts)
    btnPartTeacher: document.getElementById('btn-part-teacher'),
    btnPartAi: document.getElementById('btn-part-ai'),
    partTeacherCount: document.getElementById('part-teacher-count'),
    partAiCount: document.getElementById('part-ai-count'),
    teacherPackBar: document.getElementById('teacher-pack-bar'),
    teacherPackSyncStatus: document.getElementById('teacher-pack-sync-status'),
    btnRefreshTeacherPack: document.getElementById('btn-refresh-teacher-pack'),
    inputStudentPackFile: document.getElementById('input-student-pack-file'),
    aiPracticeBar: document.getElementById('ai-practice-bar'),
    btnAiSubMine: document.getElementById('btn-ai-sub-mine'),
    btnAiSubTeacher: document.getElementById('btn-ai-sub-teacher'),
    aiSubMineCount: document.getElementById('ai-sub-mine-count'),
    aiSubTeacherCount: document.getElementById('ai-sub-teacher-count'),
    aiSubMineBar: document.getElementById('ai-sub-mine-bar'),
    aiSubTeacherBar: document.getElementById('ai-sub-teacher-bar'),
    aiMineOwnerLabel: document.getElementById('ai-mine-owner-label'),
    btnDeleteMyAi: document.getElementById('btn-delete-my-ai'),
    aiTeacherSyncStatus: document.getElementById('ai-teacher-sync-status'),
    btnRefreshAiTeacher: document.getElementById('btn-refresh-ai-teacher'),
    btnQuickAiGenerate: document.getElementById('btn-quick-ai-generate'),
    studentQuestionSelect: document.getElementById('student-question-select'),
    studentTopicPills: document.getElementById('student-topic-pills'),
    problemStatementBody: document.getElementById('problem-statement-body'),
    monacoContainer: document.getElementById('monaco-editor-container'),
    monacoLoadingOverlay: document.getElementById('monaco-loading-overlay'),
    fallbackEditor: document.getElementById('fallback-code-editor'),
    editorAutosaveBadge: document.getElementById('editor-autosave-badge'),
    btnFontDec: document.getElementById('btn-font-dec'),
    btnFontInc: document.getElementById('btn-font-inc'),
    btnViewSolution: document.getElementById('btn-view-solution'),
    btnResetCode: document.getElementById('btn-reset-code'),

    tabConsoleRun: document.getElementById('tab-console-run'),
    tabConsoleInteractive: document.getElementById('tab-console-interactive'),
    interactiveTabDot: document.getElementById('interactive-tab-dot'),
    tabConsoleResults: document.getElementById('tab-console-results'),
    resultsScorePill: document.getElementById('results-score-pill'),
    panelConsoleRun: document.getElementById('panel-console-run'),
    panelConsoleInteractive: document.getElementById('panel-console-interactive'),
    panelConsoleResults: document.getElementById('panel-console-results'),
    btnInteractiveStart: document.getElementById('btn-interactive-start'),
    btnInteractiveStop: document.getElementById('btn-interactive-stop'),
    btnInteractiveClear: document.getElementById('btn-interactive-clear'),
    interactiveStatusBadge: document.getElementById('interactive-status-badge'),
    interactiveTerminalBox: document.getElementById('interactive-terminal-box'),
    interactiveOutputStream: document.getElementById('interactive-output-stream'),
    interactiveInputForm: document.getElementById('interactive-input-form'),
    interactivePromptInline: document.getElementById('interactive-prompt-inline'),
    interactiveStdinInput: document.getElementById('interactive-stdin-input'),
    btnRunCode: document.getElementById('btn-run-code'),
    btnSubmitGrade: document.getElementById('btn-submit-grade'),
    btnLoadSampleInput: document.getElementById('btn-load-sample-input'),
    btnClearInput: document.getElementById('btn-clear-input'),
    consoleStdin: document.getElementById('console-stdin'),
    consoleExecMeta: document.getElementById('console-exec-meta'),
    consoleStdoutBox: document.getElementById('console-stdout-box'),

    // Teacher Mode
    tabTeacherQuestions: document.getElementById('tab-teacher-questions'),
    tabTeacherAi: document.getElementById('tab-teacher-ai'),
    tabTeacherGradebook: document.getElementById('tab-teacher-gradebook'),
    teacherQCount: document.getElementById('teacher-q-count'),
    teacherAiQCount: document.getElementById('teacher-ai-q-count'),
    teacherGbCount: document.getElementById('teacher-gb-count'),
    btnTeacherNewQ: document.getElementById('btn-teacher-new-q'),
    btnPublishLive: document.getElementById('btn-publish-live'),
    btnPublishPack: document.getElementById('btn-publish-pack'),
    btnTeacherAuth: document.getElementById('btn-teacher-auth'),
    teacherQuestionsPanel: document.getElementById('teacher-questions-panel'),
    teacherGradebookPanel: document.getElementById('teacher-gradebook-panel'),
    teacherSearchQ: document.getElementById('teacher-search-q'),
    teacherQuestionList: document.getElementById('teacher-question-list'),
    teacherEditorPane: document.getElementById('teacher-editor-pane'),
    gradebookKpis: document.getElementById('gradebook-kpis'),
    gbSyncDot: document.getElementById('gb-sync-dot'),
    gbSyncStatusText: document.getElementById('gb-sync-status-text'),
    btnOpenGbSetup: document.getElementById('btn-open-gb-setup'),
    btnSyncGradebook: document.getElementById('btn-sync-gradebook'),
    gbFilterBigClass: document.getElementById('gb-filter-big-class'),
    gbFilterSmallClass: document.getElementById('gb-filter-small-class'),
    gbFilterStudent: document.getElementById('gb-filter-student'),
    gbFilterQuestion: document.getElementById('gb-filter-question'),
    gbFilterScore: document.getElementById('gb-filter-score'),
    btnGbResetFilters: document.getElementById('btn-gb-reset-filters'),
    inputImportSubmissions: document.getElementById('input-import-submissions'),
    btnExportCsv: document.getElementById('btn-export-csv'),
    btnClearGradebook: document.getElementById('btn-clear-gradebook'),
    gradebookTableHead: document.getElementById('gradebook-table-head'),
    gradebookTableBody: document.getElementById('gradebook-table-body'),

    // Modals
    modalStudentSubmit: document.getElementById('modal-student-submit'),
    formStudentSubmit: document.getElementById('form-student-submit'),
    inputStudentName: document.getElementById('input-student-name'),
    inputStudentBigClass: document.getElementById('input-student-big-class'),
    inputStudentBigClassNo: document.getElementById('input-student-big-classno'),
    inputStudentSmallClass: document.getElementById('input-student-small-class'),
    inputStudentSmallClassNo: document.getElementById('input-student-small-classno'),
    btnCloseSubmitModal: document.getElementById('btn-close-submit-modal'),
    btnCancelSubmitModal: document.getElementById('btn-cancel-submit-modal'),

    modalStudentProfile: document.getElementById('modal-student-profile'),
    formStudentProfile: document.getElementById('form-student-profile'),
    profileStudentEmail: document.getElementById('profile-student-email'),
    profileStudentName: document.getElementById('profile-student-name'),
    profileStudentBigClass: document.getElementById('profile-student-big-class'),
    profileStudentBigClassNo: document.getElementById('profile-student-big-classno'),
    profileStudentSmallClass: document.getElementById('profile-student-small-class'),
    profileStudentSmallClassNo: document.getElementById('profile-student-small-classno'),
    btnCloseProfileModal: document.getElementById('btn-close-profile-modal'),
    btnCancelProfileModal: document.getElementById('btn-cancel-profile-modal'),

    modalTeacherAuth: document.getElementById('modal-teacher-auth'),
    formTeacherAuth: document.getElementById('form-teacher-auth'),
    authNewPasscode: document.getElementById('auth-new-passcode'),
    authGoogleClientId: document.getElementById('auth-google-client-id'),
    authGithubRepo: document.getElementById('auth-github-repo'),
    authGithubToken: document.getElementById('auth-github-token'),
    authDbProvider: document.getElementById('auth-db-provider'),
    authFirebasePanel: document.getElementById('auth-firebase-panel'),
    authAppsScriptPanel: document.getElementById('auth-apps-script-panel'),
    authFirebaseProjectId: document.getElementById('auth-firebase-project-id'),
    authFirebaseApiKey: document.getElementById('auth-firebase-api-key'),
    authFirebaseTeacherEmail: document.getElementById('auth-firebase-teacher-email'),
    authFirebaseTeacherPassword: document.getElementById('auth-firebase-teacher-password'),
    btnToggleFirebaseGuide: document.getElementById('btn-toggle-firebase-guide'),
    firebaseGuideBox: document.getElementById('firebase-guide-box'),
    btnCopyFirebaseRules: document.getElementById('btn-copy-firebase-rules'),
    authGradebookSyncUrl: document.getElementById('auth-gradebook-sync-url'),
    authGradebookKey: document.getElementById('auth-gradebook-key'),
    btnToggleAppsScript: document.getElementById('btn-toggle-apps-script'),
    appsScriptGuideBox: document.getElementById('apps-script-guide-box'),
    btnCopyAppsScript: document.getElementById('btn-copy-apps-script'),
    btnCloseTeacherAuth: document.getElementById('btn-close-teacher-auth'),
    btnCancelTeacherAuth: document.getElementById('btn-cancel-teacher-auth'),

    modalConfirm: document.getElementById('modal-confirm'),
    confirmTitle: document.getElementById('confirm-title'),
    confirmMessage: document.getElementById('confirm-message'),
    btnConfirmCancel: document.getElementById('btn-confirm-cancel'),
    btnConfirmOk: document.getElementById('btn-confirm-ok'),

    modalInspectCode: document.getElementById('modal-inspect-code'),
    inspectTitle: document.getElementById('inspect-title'),
    inspectMeta: document.getElementById('inspect-meta'),
    btnCloseInspect: document.getElementById('btn-close-inspect'),
    inspectCodePre: document.getElementById('inspect-code-pre'),
    inspectCasesList: document.getElementById('inspect-cases-list'),

    modalAiSettings: document.getElementById('modal-ai-settings'),
    formAiSettings: document.getElementById('form-ai-settings'),
    aiEndpointUrl: document.getElementById('ai-endpoint-url'),
    aiApiKey: document.getElementById('ai-api-key'),
    aiModelName: document.getElementById('ai-model-name'),
    btnCloseAiSettings: document.getElementById('btn-close-ai-settings'),
    btnCancelAiSettings: document.getElementById('btn-cancel-ai-settings'),
    btnClearAiSettings: document.getElementById('btn-clear-ai-settings'),
    btnPresetGemini: document.getElementById('btn-preset-gemini'),

    modalSolution: document.getElementById('modal-solution'),
    solutionModalTitle: document.getElementById('solution-modal-title'),
    solutionModalTopic: document.getElementById('solution-modal-topic'),
    btnCloseSolution: document.getElementById('btn-close-solution'),
    solutionCodePre: document.getElementById('solution-code-pre'),
    solutionVerifyBox: document.getElementById('solution-verify-box'),
    btnVerifySolution: document.getElementById('btn-verify-solution'),
    btnCopySolution: document.getElementById('btn-copy-solution'),
    btnLoadSolution: document.getElementById('btn-load-solution'),

    toastContainer: document.getElementById('toast-container')
  };

  // --------------------------------------------------------------------------
  // 6. UTILITIES (HTML Escaping, Toasts, Confirm Dialog, Normalization)
  // --------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generateId(prefix = 'q') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function formatTimestamp(isoStr) {
    try {
      const d = new Date(isoStr);
      return d.toLocaleString('en-HK', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return isoStr;
    }
  }

  function normalizeOutput(str) {
    return String(str ?? '')
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map((line) => line.replace(/\s+$/g, ''))
      .join('\n')
      .replace(/\n+$/g, '');
  }

  function showToast(message, type = 'info') {
    const colors = {
      info: 'bg-slate-800 border-sky-500/50 text-sky-100',
      success: 'bg-emerald-950/95 border-emerald-500/50 text-emerald-100',
      error: 'bg-rose-950/95 border-rose-500/50 text-rose-100',
      warning: 'bg-amber-950/95 border-amber-500/50 text-amber-100'
    };
    const toast = document.createElement('div');
    toast.className = `toast-enter pointer-events-auto px-4 py-2.5 rounded-lg border shadow-xl text-xs sm:text-sm font-medium max-w-sm ${colors[type] || colors.info}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, type === 'error' ? 7500 : 3400);
  }

  function showConfirm(title, message, okLabel = 'Confirm') {
    return new Promise((resolve) => {
      el.confirmTitle.textContent = title;
      el.confirmMessage.textContent = message;
      el.btnConfirmOk.textContent = okLabel;
      el.modalConfirm.classList.remove('hidden');

      const cleanup = (result) => {
        el.modalConfirm.classList.add('hidden');
        el.btnConfirmOk.removeEventListener('click', onOk);
        el.btnConfirmCancel.removeEventListener('click', onCancel);
        resolve(result);
      };
      const onOk = () => cleanup(true);
      const onCancel = () => cleanup(false);

      el.btnConfirmOk.addEventListener('click', onOk);
      el.btnConfirmCancel.addEventListener('click', onCancel);
    });
  }

  function getTopicBadgeClass(topic) {
    switch (topic) {
      case '1D Lists':
        return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
      case 'For Loops':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'While Loops':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      case 'Combined':
        return 'bg-violet-500/15 text-violet-300 border-violet-500/30';
      default:
        return 'bg-slate-700 text-slate-300 border-slate-600';
    }
  }

  // --------------------------------------------------------------------------
  // 7. PYODIDE INITIALIZATION & PYTHON EXECUTION ENGINE (WITH I/O MOCKING)
  // --------------------------------------------------------------------------
  function setPyodideStatus(mode, text) {
    el.btnRetryPyodide.classList.add('hidden');
    if (mode === 'loading') {
      el.pyodidePill.className =
        'flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30 whitespace-nowrap';
      el.pyodideDot.className = 'w-2 h-2 rounded-full bg-amber-400 pulse-dot';
    } else if (mode === 'ready') {
      el.pyodidePill.className =
        'flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 whitespace-nowrap';
      el.pyodideDot.className = 'w-2 h-2 rounded-full bg-emerald-400';
    } else {
      el.pyodidePill.className =
        'flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/15 text-rose-300 border border-rose-500/40 whitespace-nowrap';
      el.pyodideDot.className = 'w-2 h-2 rounded-full bg-rose-400';
      el.btnRetryPyodide.classList.remove('hidden');
    }
    el.pyodideText.textContent = text;
  }

  async function initPyodideRuntime() {
    if (pyodideLoading || pyodideReady) return;
    pyodideLoading = true;
    setPyodideStatus('loading', 'Loading Python 3...');

    try {
      if (typeof loadPyodide !== 'function') {
        throw new Error(
          'Pyodide script failed to load. Please check your internet connection on the first visit so the runtime can be cached.'
        );
      }

      pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX_URL });

      // Install pure-Python runner helper that intercepts input(), captures stdout/stderr,
      // isolates globals per run, formats tracebacks cleanly from main.py,
      // and guards against infinite while loops using sys.settrace.
      await pyodide.runPythonAsync(`
import sys, io, builtins, traceback, time

def _hkdse_execute(code_str, stdin_str, timeout_sec=3.0):
    normalized_in = (stdin_str or "").replace("\\r\\n", "\\n")
    in_buf = io.StringIO(normalized_in)
    out_buf = io.StringIO()
    err_buf = io.StringIO()

    orig_stdin = sys.stdin
    orig_stdout = sys.stdout
    orig_stderr = sys.stderr
    orig_input = builtins.input

    def mocked_input(prompt=""):
        if prompt:
            out_buf.write(str(prompt))
        line = in_buf.readline()
        if line == "":
            raise EOFError("EOF when reading a line (your program called input() more times than the input provided)")
        if line.endswith("\\n"):
            return line[:-1]
        return line

    start_t = time.monotonic()
    step_count = 0

    def _trace_guard(frame, event, arg):
        nonlocal step_count
        step_count += 1
        if (step_count & 511) == 0:
            if (time.monotonic() - start_t) > timeout_sec:
                raise TimeoutError(f"Execution timed out after {timeout_sec:.1f}s (possible infinite loop)")
        return _trace_guard

    sys.stdin = in_buf
    sys.stdout = out_buf
    sys.stderr = err_buf
    builtins.input = mocked_input

    ok = True
    err_text = ""
    err_type = ""

    try:
        compiled = compile(code_str, "main.py", "exec")
        exec_globals = {"__name__": "__main__", "__builtins__": builtins}
        sys.settrace(_trace_guard)
        exec(compiled, exec_globals)
    except SyntaxError as se:
        ok = False
        err_type = "SyntaxError"
        err_text = "".join(traceback.format_exception_only(type(se), se))
        # Include formatted syntax details with line & offset
        err_text = "".join(traceback.format_exception(type(se), se, None))
    except SystemExit:
        pass
    except BaseException as exc:
        ok = False
        err_type = type(exc).__name__
        tb = exc.__traceback__
        # Skip the outer exec() frame so traceback points directly to main.py
        user_tb = tb.tb_next if (tb is not None and tb.tb_next is not None) else tb
        err_text = "".join(traceback.format_exception(type(exc), exc, user_tb))
    finally:
        sys.settrace(None)
        sys.stdin = orig_stdin
        sys.stdout = orig_stdout
        sys.stderr = orig_stderr
        builtins.input = orig_input

    elapsed_ms = round((time.monotonic() - start_t) * 1000.0, 1)
    stderr_extra = err_buf.getvalue()
    if stderr_extra and not err_text:
        err_text = stderr_extra

    return {
        "ok": ok,
        "stdout": out_buf.getvalue(),
        "error": err_text,
        "error_type": err_type,
        "elapsed_ms": elapsed_ms
    }

class _HKDSENeedInput(Exception):
    def __init__(self, prompt=""):
        self.prompt = prompt

def _hkdse_interactive_step(code_str, inputs_list, timeout_sec=3.0):
    inputs = list(inputs_list or [])
    out_buf = io.StringIO()
    err_buf = io.StringIO()
    segments = []
    input_idx = 0

    def _flush_out():
        val = out_buf.getvalue()
        if val:
            segments.append(["out", val])
            out_buf.seek(0)
            out_buf.truncate(0)

    orig_stdin = sys.stdin
    orig_stdout = sys.stdout
    orig_stderr = sys.stderr
    orig_input = builtins.input

    def interactive_input(prompt=""):
        nonlocal input_idx
        _flush_out()
        p_str = "" if prompt is None else str(prompt)
        if p_str:
            segments.append(["prompt", p_str])
        if input_idx < len(inputs):
            val = str(inputs[input_idx])
            input_idx += 1
            segments.append(["in", val + "\\n"])
            return val
        raise _HKDSENeedInput(p_str)

    start_t = time.monotonic()
    step_count = 0

    def _trace_guard(frame, event, arg):
        nonlocal step_count
        step_count += 1
        if (step_count & 511) == 0:
            if (time.monotonic() - start_t) > timeout_sec:
                raise TimeoutError(f"Execution timed out after {timeout_sec:.1f}s (possible infinite loop)")
        return _trace_guard

    sys.stdin = io.StringIO("")
    sys.stdout = out_buf
    sys.stderr = err_buf
    builtins.input = interactive_input

    status = "done"
    waiting_prompt = ""
    err_text = ""
    err_type = ""

    try:
        compiled = compile(code_str, "main.py", "exec")
        exec_globals = {"__name__": "__main__", "__builtins__": builtins}
        sys.settrace(_trace_guard)
        exec(compiled, exec_globals)
    except _HKDSENeedInput as need:
        status = "waiting_input"
        waiting_prompt = need.prompt
    except SyntaxError as se:
        status = "error"
        err_type = "SyntaxError"
        err_text = "".join(traceback.format_exception(type(se), se, None))
    except SystemExit:
        status = "done"
    except BaseException as exc:
        status = "error"
        err_type = type(exc).__name__
        tb = exc.__traceback__
        user_tb = tb.tb_next if (tb is not None and tb.tb_next is not None) else tb
        err_text = "".join(traceback.format_exception(type(exc), exc, user_tb))
    finally:
        sys.settrace(None)
        _flush_out()
        sys.stdin = orig_stdin
        sys.stdout = orig_stdout
        sys.stderr = orig_stderr
        builtins.input = orig_input

    elapsed_ms = round((time.monotonic() - start_t) * 1000.0, 1)
    stderr_extra = err_buf.getvalue()
    if stderr_extra and not err_text:
        err_text = stderr_extra

    return {
        "status": status,
        "waiting_prompt": waiting_prompt,
        "segments": segments,
        "error": err_text,
        "error_type": err_type,
        "elapsed_ms": elapsed_ms
    }
`);

      pyodideReady = true;
      setPyodideStatus('ready', 'Python 3 Ready');
    } catch (err) {
      console.error('Pyodide failed to initialize:', err);
      pyodideReady = false;
      setPyodideStatus('error', 'Python Load Failed');
      showToast(err.message || 'Failed to load Pyodide runtime.', 'error');
    } finally {
      pyodideLoading = false;
    }
  }

  async function executePythonCode(codeStr, stdinStr, timeoutSec = 3.0) {
    if (!pyodideReady || !pyodide) {
      throw new Error('Python 3 runtime is still loading or unavailable. Please wait or click Retry.');
    }

    pyodide.globals.set('_arg_code', codeStr);
    pyodide.globals.set('_arg_stdin', stdinStr);
    pyodide.globals.set('_arg_timeout', timeoutSec);

    const pyResult = await pyodide.runPythonAsync(
      '_hkdse_execute(_arg_code, _arg_stdin, _arg_timeout)'
    );
    const jsMap = pyResult.toJs({ dict_converter: Object.fromEntries });
    pyResult.destroy();
    pyodide.globals.delete('_arg_code');
    pyodide.globals.delete('_arg_stdin');
    pyodide.globals.delete('_arg_timeout');

    return jsMap;
  }

  async function executeInteractiveStep(codeStr, inputsArr, timeoutSec = 3.0) {
    if (!pyodideReady || !pyodide) {
      throw new Error('Python 3 runtime is still loading or unavailable. Please wait or click Retry.');
    }

    const pyInputs = pyodide.toPy(inputsArr || []);
    pyodide.globals.set('_arg_code', codeStr);
    pyodide.globals.set('_arg_inputs', pyInputs);
    pyodide.globals.set('_arg_timeout', timeoutSec);

    const pyResult = await pyodide.runPythonAsync(
      '_hkdse_interactive_step(_arg_code, _arg_inputs, _arg_timeout)'
    );
    const jsMap = pyResult.toJs({ dict_converter: Object.fromEntries });
    pyResult.destroy();
    pyInputs.destroy();
    pyodide.globals.delete('_arg_code');
    pyodide.globals.delete('_arg_inputs');
    pyodide.globals.delete('_arg_timeout');

    return jsMap;
  }

  // --------------------------------------------------------------------------
  // 8. MONACO EDITOR INTEGRATION
  // --------------------------------------------------------------------------
  function getActiveQuestionIdForView() {
    if (state.studentSection !== 'ai') return state.activeQuestionId;
    return state.aiSubSection === 'teacher' ? state.activeAiTeacherQuestionId : state.activeAiQuestionId;
  }

  function setActiveQuestionIdForView(qid) {
    if (state.studentSection !== 'ai') state.activeQuestionId = qid;
    else if (state.aiSubSection === 'teacher') state.activeAiTeacherQuestionId = qid;
    else state.activeAiQuestionId = qid;
  }

  function getActiveQuestion() {
    const pool = getStudentSectionQuestions();
    const targetId = getActiveQuestionIdForView();
    let q = pool.find((item) => item.id === targetId);
    if (!q && pool.length > 0) {
      q = pool[0];
      setActiveQuestionIdForView(q.id);
    }
    return q || null;
  }

  function getEditorCode() {
    if (monacoReady && monacoEditor) {
      return monacoEditor.getValue();
    }
    return el.fallbackEditor.value;
  }

  function setEditorCode(code) {
    if (monacoReady && monacoEditor) {
      monacoEditor.setValue(code || '');
    } else {
      el.fallbackEditor.value = code || '';
    }
  }

  function initMonacoEditor() {
    const initialQuestion = getActiveQuestion();
    const initialCode = initialQuestion
      ? (state.drafts[initialQuestion.id] ?? initialQuestion.starter_code)
      : '# No published questions available.';

    if (typeof window.require !== 'function') {
      // Offline fallback if loader.min.js wasn't cached
      el.monacoLoadingOverlay.classList.add('hidden');
      el.monacoContainer.classList.add('hidden');
      el.fallbackEditor.classList.remove('hidden');
      el.fallbackEditor.value = initialCode;
      el.fallbackEditor.addEventListener('input', handleEditorContentChanged);
      return;
    }

    window.require.config({
      paths: { vs: `${MONACO_BASE_URL}/vs` }
    });

    // Cross-origin Web Worker bootstrapper for CDN-hosted Monaco
    window.MonacoEnvironment = {
      getWorkerUrl: function () {
        const workerBootstrap = `
          self.MonacoEnvironment = { baseUrl: '${MONACO_BASE_URL}/' };
          importScripts('${MONACO_BASE_URL}/vs/base/worker/workerMain.js');
        `;
        return `data:text/javascript;charset=utf-8,${encodeURIComponent(workerBootstrap)}`;
      }
    };

    window.require(['vs/editor/editor.main'], () => {
      monacoEditor = monaco.editor.create(el.monacoContainer, {
        value: initialCode,
        language: 'python',
        theme: state.theme === 'light' ? 'vs' : 'vs-dark',
        fontSize: state.editorFontSize || 14,
        lineNumbers: 'on',
        autoIndent: 'full',
        tabSize: 4,
        insertSpaces: true,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        padding: { top: 12, bottom: 12 },
        renderLineHighlight: 'all',
        suggestOnTriggerCharacters: true
      });

      // Keyboard shortcuts inside Monaco
      monacoEditor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
        if (activeConsoleTab === 'interactive') startInteractiveRun();
        else runWithCustomInput();
      });
      monacoEditor.addCommand(
        monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter,
        () => {
          openStudentSubmitModal();
        }
      );

      monacoEditor.onDidChangeModelContent(handleEditorContentChanged);

      monacoReady = true;
      el.monacoLoadingOverlay.classList.add('hidden');

      // Keep layout responsive when panes are resized
      if (typeof ResizeObserver !== 'undefined') {
        const ro = new ResizeObserver(() => {
          if (monacoEditor) monacoEditor.layout();
        });
        ro.observe(el.monacoContainer);
      }
    }, (err) => {
      console.error('Monaco failed to load:', err);
      el.monacoLoadingOverlay.classList.add('hidden');
      el.monacoContainer.classList.add('hidden');
      el.fallbackEditor.classList.remove('hidden');
      el.fallbackEditor.value = initialCode;
      el.fallbackEditor.addEventListener('input', handleEditorContentChanged);
      showToast('Monaco Editor failed to load from CDN; switched to plain code editor.', 'warning');
    });
  }

  let autosaveTimer = null;
  function handleEditorContentChanged() {
    const q = getActiveQuestion();
    if (!q) return;
    state.drafts[q.id] = getEditorCode();
    el.editorAutosaveBadge.textContent = 'Saving...';
    clearTimeout(autosaveTimer);
    autosaveTimer = setTimeout(() => {
      saveState();
      el.editorAutosaveBadge.textContent = 'Saved locally';
    }, 250);
  }

  // --------------------------------------------------------------------------
  // 9. STUDENT MODE: RENDERING, RUNNING & GRADING
  // --------------------------------------------------------------------------
  function getPublishedQuestions() {
    return state.questions.filter(
      (q) => q.status === 'Published' && q.source !== 'ai_student' && q.source !== 'ai_teacher'
    );
  }

  function getTeacherAiPracticeQuestions() {
    return state.questions.filter((q) => q.status === 'Published' && q.source === 'ai_teacher');
  }

  function getStudentOwnAiQuestions() {
    const currentEmail = (state.session?.email || '').trim().toLowerCase();
    return state.questions.filter((q) => {
      if (q.source !== 'ai_student') return false;
      if (!q.ownerEmail || !currentEmail) return true;
      return q.ownerEmail.toLowerCase() === currentEmail;
    });
  }

  function getAiPracticeQuestions() {
    return [...getStudentOwnAiQuestions(), ...getTeacherAiPracticeQuestions()];
  }

  function getStudentSectionQuestions() {
    if (state.studentSection !== 'ai') return getPublishedQuestions();
    return state.aiSubSection === 'teacher' ? getTeacherAiPracticeQuestions() : getStudentOwnAiQuestions();
  }

  function updateAiToolbarVisibility() {
    if (!el.aiGeneratorControls) return;
    const isTeacher = state.role === 'teacher';
    const showAi = isTeacher || (state.role === 'student' && state.studentSection === 'ai');
    if (showAi) {
      el.aiGeneratorControls.classList.remove('hidden');
    } else {
      el.aiGeneratorControls.classList.add('hidden');
    }
    if (el.teacherAiTargetWrap) {
      el.teacherAiTargetWrap.classList.toggle('hidden', !isTeacher);
    }
  }

  function switchAiSubSection(subSection, shouldRender = true) {
    state.aiSubSection = subSection === 'teacher' ? 'teacher' : 'mine';
    saveState();

    const isTeacherAi = state.aiSubSection === 'teacher';
    if (el.btnAiSubMine && el.btnAiSubTeacher) {
      el.btnAiSubMine.className = !isTeacherAi
        ? 'px-2 py-1 rounded text-[11px] font-semibold bg-violet-600 text-white transition flex items-center justify-center gap-1.5'
        : 'px-2 py-1 rounded text-[11px] font-semibold text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5';
      el.btnAiSubTeacher.className = isTeacherAi
        ? 'px-2 py-1 rounded text-[11px] font-semibold bg-sky-600 text-white transition flex items-center justify-center gap-1.5'
        : 'px-2 py-1 rounded text-[11px] font-semibold text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5';
    }
    el.aiSubMineBar?.classList.toggle('hidden', isTeacherAi);
    el.aiSubTeacherBar?.classList.toggle('hidden', !isTeacherAi);

    if (el.aiMineOwnerLabel) {
      const email = state.session?.email;
      el.aiMineOwnerLabel.textContent = email
        ? `Saved for ${email}`
        : 'Saved locally for your account.';
    }

    if (isTeacherAi && state.session?.role !== 'teacher') {
      scheduleStudentPackSync(false);
    }
    if (shouldRender) {
      renderStudentProblem();
    }
  }

  function switchStudentSection(section) {
    state.studentSection = section === 'ai' ? 'ai' : 'teacher';
    saveState();

    const isAi = state.studentSection === 'ai';
    if (isAi) {
      el.btnPartTeacher.className =
        'px-2.5 py-1.5 rounded-md text-xs font-semibold text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5';
      el.btnPartAi.className =
        'px-2.5 py-1.5 rounded-md text-xs font-semibold bg-violet-600 text-white transition flex items-center justify-center gap-1.5';
      el.teacherPackBar.classList.add('hidden');
      el.aiPracticeBar.classList.remove('hidden');
      switchAiSubSection(state.aiSubSection || 'mine', false);
    } else {
      el.btnPartTeacher.className =
        'px-2.5 py-1.5 rounded-md text-xs font-semibold bg-sky-600 text-white transition flex items-center justify-center gap-1.5';
      el.btnPartAi.className =
        'px-2.5 py-1.5 rounded-md text-xs font-semibold text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5';
      el.teacherPackBar.classList.remove('hidden');
      el.aiPracticeBar.classList.add('hidden');
      if (state.session?.role !== 'teacher') {
        scheduleStudentPackSync(false);
      }
    }
    updateAiToolbarVisibility();
    renderStudentProblem();
  }

  function getBestScoreForQuestion(questionId) {
    const attempts = state.gradebook.filter((g) => g.questionId === questionId);
    if (attempts.length === 0) return null;
    return Math.max(...attempts.map((a) => a.score));
  }

  function renderStudentQuestionSelect() {
    const teacherQs = getPublishedQuestions();
    const myAiQs = getStudentOwnAiQuestions();
    const teacherAiQs = getTeacherAiPracticeQuestions();
    const aiQs = [...myAiQs, ...teacherAiQs];

    if (el.partTeacherCount) el.partTeacherCount.textContent = teacherQs.length;
    if (el.partAiCount) el.partAiCount.textContent = aiQs.length;
    if (el.aiSubMineCount) el.aiSubMineCount.textContent = myAiQs.length;
    if (el.aiSubTeacherCount) el.aiSubTeacherCount.textContent = teacherAiQs.length;

    const pool = getStudentSectionQuestions();
    const filtered =
      state.studentTopicFilter === 'All'
        ? pool
        : pool.filter((q) => q.topic === state.studentTopicFilter);

    // Update topic pill active styles
    el.studentTopicPills.querySelectorAll('.topic-pill').forEach((btn) => {
      const active = btn.dataset.topic === state.studentTopicFilter;
      btn.className = active
        ? 'topic-pill px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-600 text-white'
        : 'topic-pill px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700';
    });

    el.studentQuestionSelect.innerHTML = '';

    if (filtered.length === 0) {
      el.btnDeleteMyAi?.classList.add('hidden');
      const opt = document.createElement('option');
      opt.value = '';
      if (state.studentSection === 'ai') {
        if (state.aiSubSection === 'teacher') {
          opt.textContent =
            teacherAiQs.length === 0
              ? 'No teacher AI practice questions posted yet'
              : `No teacher AI practice questions under "${state.studentTopicFilter}"`;
        } else {
          opt.textContent =
            myAiQs.length === 0
              ? 'No personal AI questions yet — click Generate New Question'
              : `No personal AI questions under "${state.studentTopicFilter}"`;
        }
      } else {
        opt.textContent =
          teacherQs.length === 0
            ? 'No published teacher questions yet'
            : `No teacher questions under "${state.studentTopicFilter}"`;
      }
      el.studentQuestionSelect.appendChild(opt);
      return;
    }

    const activeId = getActiveQuestionIdForView();
    if (!filtered.some((q) => q.id === activeId)) {
      setActiveQuestionIdForView(filtered[0].id);
      saveState();
    }

    const currentSelectedId = getActiveQuestionIdForView();
    if (el.btnDeleteMyAi) {
      const showDel = state.studentSection === 'ai' && state.aiSubSection !== 'teacher';
      el.btnDeleteMyAi.classList.toggle('hidden', !showDel);
    }

    filtered.forEach((q, idx) => {
      const best = getBestScoreForQuestion(q.id);
      const badge = best === 100 ? '✓ ' : best !== null ? `(${best}%) ` : '';
      const opt = document.createElement('option');
      opt.value = q.id;
      opt.textContent = `${badge}${idx + 1}. ${q.title} [${q.topic}]`;
      if (q.id === currentSelectedId) opt.selected = true;
      el.studentQuestionSelect.appendChild(opt);
    });
  }

  async function deleteCurrentStudentAiQuestion() {
    if (state.studentSection !== 'ai' || state.aiSubSection === 'teacher') return;
    const q = getActiveQuestion();
    if (!q || q.source !== 'ai_student') return;
    const ok = await showConfirm(
      'Delete My AI Question',
      `Delete "${q.title}" from your personal AI Self-Practice bank?`,
      'Delete'
    );
    if (!ok) return;
    state.questions = state.questions.filter((item) => item.id !== q.id);
    delete state.drafts[q.id];
    const remaining = getStudentOwnAiQuestions();
    state.activeAiQuestionId = remaining[0]?.id || null;
    saveState();
    deleteStudentAiQuestionFromFirebase(q.id);
    renderStudentProblem();
    showToast('Deleted question from your AI Self-Practice.', 'info');
  }

  function renderStudentProblem() {
    renderStudentQuestionSelect();
    const q = getActiveQuestion();

    if (!q) {
      if (state.studentSection === 'ai') {
        if (state.aiSubSection === 'teacher') {
          el.problemStatementBody.innerHTML = `
            <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-3">
              <p class="text-sm font-semibold text-white">AI Self-Practice · Posted by Teacher</p>
              <p class="text-xs text-slate-400 leading-relaxed">
                No teacher-posted AI Self-Practice questions yet. Click <strong>Refresh</strong> above to check for updates, or switch to <strong>My AI Questions</strong> to generate your own.
              </p>
              <button type="button" data-action="switch-ai-mine"
                      class="px-4 py-2 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white shadow transition">
                Go to My AI Questions
              </button>
            </div>`;
          el.problemStatementBody.querySelector('[data-action="switch-ai-mine"]')?.addEventListener('click', () => switchAiSubSection('mine'));
        } else {
          el.problemStatementBody.innerHTML = `
            <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-3">
              <p class="text-sm font-semibold text-white">AI Self-Practice · My AI Questions</p>
              <p class="text-xs text-slate-400 leading-relaxed">
                Generate unlimited HKDSE ICT Core D Python practice problems saved privately for your account.
              </p>
              <button type="button" data-action="empty-ai-gen"
                      class="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-violet-600 to-sky-600 hover:from-violet-500 hover:to-sky-500 text-white shadow transition">
                Generate Your First AI Practice Question
              </button>
            </div>`;
          el.problemStatementBody.querySelector('[data-action="empty-ai-gen"]')?.addEventListener('click', handleGenerateNewQuestion);
        }
      } else {
        el.problemStatementBody.innerHTML = `
          <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-2">
            <p class="text-sm font-semibold text-slate-200">No Published Teacher Questions</p>
            <p class="text-xs text-slate-400">Click <strong>Refresh</strong> above to check for new questions from your teacher, or switch to <strong>AI Self-Practice</strong>.</p>
          </div>`;
      }
      return;
    }

    const bestScore = getBestScoreForQuestion(q.id);
    const recentAttempts = state.gradebook.filter((g) => g.questionId === q.id).slice(0, 5);
    const visibleCount = q.test_cases.filter((tc) => !tc.is_hidden).length;
    const hiddenCount = q.test_cases.length - visibleCount;

    el.problemStatementBody.innerHTML = `
      <div class="space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getTopicBadgeClass(q.topic)}">
            ${escapeHtml(q.topic)}
          </span>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
            ${q.test_cases.length} Test Cases (${visibleCount} visible · ${hiddenCount} hidden)
          </span>
          ${
            bestScore !== null
              ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  bestScore === 100
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                    : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                }">Best: ${bestScore}%</span>`
              : ''
          }
        </div>
        <h2 class="text-lg sm:text-xl font-bold text-white leading-snug">${escapeHtml(q.title)}</h2>
      </div>

      <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
        <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-400">Problem Description</h3>
        <div class="text-sm text-slate-200 leading-relaxed whitespace-pre-line">${escapeHtml(q.description)}</div>
      </div>

      <div class="grid grid-cols-1 gap-3">
        <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-sky-400">Input Specification</h3>
          <div class="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">${escapeHtml(q.input_spec)}</div>
        </div>
        <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-emerald-400">Output Specification</h3>
          <div class="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">${escapeHtml(q.output_spec)}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          <div class="px-3 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Sample Input</span>
            <button type="button" data-action="use-sample" class="text-[11px] text-sky-400 hover:text-sky-300 font-medium">
              Load to Console
            </button>
          </div>
          <pre class="p-3 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre">${escapeHtml(q.sample_input)}</pre>
        </div>

        <div class="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          <div class="px-3 py-1.5 bg-slate-900 border-b border-slate-800">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Sample Output</span>
          </div>
          <pre class="p-3 text-xs font-mono text-emerald-300 overflow-x-auto whitespace-pre">${escapeHtml(q.sample_output)}</pre>
        </div>
      </div>

      <div class="bg-indigo-950/30 border border-indigo-500/20 rounded-xl p-3 text-xs text-indigo-200/90">
        <strong>Syllabus Reminder (Core D):</strong> Use only 1D lists, <code>for</code>/<code>while</code> loops, <code>if/elif/else</code>, basic string operations, and <code>input()</code>/<code>print()</code>. Avoid recursion, classes, dictionaries, sets, or third-party libraries.
      </div>

      ${
        recentAttempts.length > 0
          ? `
        <div class="bg-slate-900/50 border border-slate-800 rounded-xl p-3.5 space-y-2">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-400">Recent Submissions for This Problem</h3>
          <div class="space-y-1.5">
            ${recentAttempts
              .map(
                (att) => `
              <div class="flex items-center justify-between text-xs bg-slate-950/80 border border-slate-800/80 rounded-lg px-3 py-1.5">
                <span class="text-slate-300 truncate">${escapeHtml(att.studentName)} (${escapeHtml(formatStudentClassLabel(att))})</span>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="font-semibold ${att.score === 100 ? 'text-emerald-400' : 'text-amber-400'}">${att.score}% (${att.passed}/${att.total})</span>
                  <span class="text-slate-500 hidden sm:inline">${escapeHtml(formatTimestamp(att.timestamp))}</span>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>`
          : ''
      }
    `;

    // Bind "Load to Console" button inside problem statement
    const useSampleBtn = el.problemStatementBody.querySelector('[data-action="use-sample"]');
    if (useSampleBtn) {
      useSampleBtn.addEventListener('click', () => {
        el.consoleStdin.value = q.sample_input;
        switchConsoleTab('run');
        showToast('Sample input loaded into console.', 'info');
      });
    }

    // Load saved draft or starter code into editor
    const draft = state.drafts[q.id];
    setEditorCode(draft !== undefined ? draft : q.starter_code);

    // Pre-fill stdin with sample input if console is currently empty
    if (!el.consoleStdin.value.trim()) {
      el.consoleStdin.value = q.sample_input;
    }

    // Reset interactive terminal session when switching problems
    clearInteractiveTerminal(false);
  }

  function switchConsoleTab(tab) {
    activeConsoleTab = tab;
    const activeCls = 'px-3 py-1 rounded-md text-xs font-semibold bg-slate-800 text-sky-400 border border-slate-700 flex items-center gap-1.5';
    const inactiveCls = 'px-3 py-1 rounded-md text-xs font-semibold text-slate-400 hover:text-white border border-transparent flex items-center gap-1.5';

    el.tabConsoleRun.className = tab === 'run' ? activeCls : inactiveCls;
    if (el.tabConsoleInteractive) {
      el.tabConsoleInteractive.className = tab === 'interactive' ? activeCls : inactiveCls;
    }
    el.tabConsoleResults.className = tab === 'results' ? activeCls : inactiveCls;

    el.panelConsoleRun.classList.toggle('hidden', tab !== 'run');
    el.panelConsoleInteractive?.classList.toggle('hidden', tab !== 'interactive');
    el.panelConsoleResults.classList.toggle('hidden', tab !== 'results');

    if (tab === 'interactive') {
      if (interactiveSession.status === 'idle' && pyodideReady && !isExecutingPython) {
        startInteractiveRun();
      } else if (interactiveSession.status === 'waiting_input') {
        requestAnimationFrame(() => el.interactiveStdinInput?.focus());
      }
    }
  }

  function setInteractiveBadge(status, label) {
    if (!el.interactiveStatusBadge) return;
    const styles = {
      idle: 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700',
      waiting_input: 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30',
      done: 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
      error: 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30',
      stopped: 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-400 border border-slate-700'
    };
    el.interactiveStatusBadge.className = styles[status] || styles.idle;
    el.interactiveStatusBadge.textContent = label;
    el.interactiveTabDot?.classList.toggle('hidden', status !== 'waiting_input');
    if (el.btnInteractiveStop) {
      el.btnInteractiveStop.disabled = status !== 'waiting_input';
    }
  }

  function clearInteractiveTerminal(focusTab = false) {
    interactiveSession = { code: '', inputs: [], status: 'idle' };
    setInteractiveBadge('idle', 'Ready');
    if (el.interactiveInputForm) el.interactiveInputForm.classList.add('hidden');
    if (el.interactivePromptInline) {
      el.interactivePromptInline.textContent = '';
      el.interactivePromptInline.classList.add('hidden');
    }
    if (el.interactiveStdinInput) el.interactiveStdinInput.value = '';
    if (el.interactiveOutputStream) {
      el.interactiveOutputStream.innerHTML =
        '<span class="text-slate-500 italic">Click "▶ Run / Restart" to run your code step-by-step and type input() values live as prompts appear.</span>';
    }
    if (focusTab) switchConsoleTab('interactive');
  }

  function renderInteractiveResult(res) {
    const segments = Array.isArray(res.segments) ? res.segments : [];
    let displaySegs = segments;
    let inlinePrompt = '';

    if (
      res.status === 'waiting_input' &&
      segments.length > 0 &&
      segments[segments.length - 1]?.[0] === 'prompt'
    ) {
      inlinePrompt = segments[segments.length - 1][1] || '';
      displaySegs = segments.slice(0, -1);
    }

    let html = displaySegs
      .map(([kind, text]) => {
        if (kind === 'in') {
          return `<span class="text-sky-300 font-semibold">${escapeHtml(text)}</span>`;
        }
        if (kind === 'prompt') {
          return `<span class="text-slate-100 font-medium">${escapeHtml(text)}</span>`;
        }
        return `<span class="text-emerald-300">${escapeHtml(text)}</span>`;
      })
      .join('');

    if (res.status === 'done') {
      html += `<div class="mt-2 pt-1.5 border-t border-slate-800/70 text-[11px] text-slate-400 italic">--- Program finished (${res.elapsed_ms} ms) ---</div>`;
    } else if (res.status === 'error' && res.error) {
      html += `<div class="mt-2 bg-rose-950/60 border border-rose-500/40 rounded-lg p-2.5"><div class="text-[10px] uppercase tracking-wider text-rose-400 font-semibold mb-1">Python Error Traceback</div><pre class="console-output-pre text-rose-200">${escapeHtml(res.error)}</pre></div>`;
    }

    if (!html && res.status === 'waiting_input') {
      html = '<span class="text-slate-500 italic">Program started — waiting for your input below:</span>';
    }
    el.interactiveOutputStream.innerHTML = html;

    if (res.status === 'waiting_input') {
      setInteractiveBadge('waiting_input', 'Waiting for input()');
      if (el.interactivePromptInline) {
        if (inlinePrompt) {
          el.interactivePromptInline.textContent = inlinePrompt;
          el.interactivePromptInline.classList.remove('hidden');
        } else {
          el.interactivePromptInline.textContent = '';
          el.interactivePromptInline.classList.add('hidden');
        }
      }
      el.interactiveInputForm?.classList.remove('hidden');
      requestAnimationFrame(() => {
        if (el.interactiveTerminalBox) {
          el.interactiveTerminalBox.scrollTop = el.interactiveTerminalBox.scrollHeight;
        }
        el.interactiveStdinInput?.focus();
      });
    } else {
      el.interactiveInputForm?.classList.add('hidden');
      if (res.status === 'done') {
        setInteractiveBadge('done', `Finished (${res.elapsed_ms} ms)`);
      } else {
        setInteractiveBadge('error', res.error_type || 'Error');
      }
      if (el.interactiveTerminalBox) {
        el.interactiveTerminalBox.scrollTop = el.interactiveTerminalBox.scrollHeight;
      }
    }
  }

  async function advanceInteractiveRun() {
    if (isExecutingPython) return;
    if (!pyodideReady) {
      showToast('Python 3 runtime is still loading. Please wait a moment.', 'warning');
      return;
    }

    isExecutingPython = true;
    if (el.btnInteractiveStart) el.btnInteractiveStart.disabled = true;
    el.btnRunCode.disabled = true;
    el.btnSubmitGrade.disabled = true;

    try {
      const res = await executeInteractiveStep(interactiveSession.code, interactiveSession.inputs, 3.0);
      interactiveSession.status = res.status;
      renderInteractiveResult(res);
    } catch (err) {
      interactiveSession.status = 'error';
      setInteractiveBadge('error', 'Error');
      el.interactiveInputForm?.classList.add('hidden');
      el.interactiveOutputStream.innerHTML += `<div class="mt-2 bg-rose-950/60 border border-rose-500/40 rounded-lg p-2.5 text-rose-200">${escapeHtml(err.message)}</div>`;
    } finally {
      isExecutingPython = false;
      if (el.btnInteractiveStart) el.btnInteractiveStart.disabled = false;
      el.btnRunCode.disabled = false;
      el.btnSubmitGrade.disabled = false;
    }
  }

  function startInteractiveRun() {
    if (isExecutingPython) return;
    if (!pyodideReady) {
      showToast('Python 3 runtime is still loading. Please wait a moment.', 'warning');
      return;
    }
    interactiveSession = {
      code: getEditorCode(),
      inputs: [],
      status: 'running'
    };
    if (activeConsoleTab !== 'interactive') {
      switchConsoleTab('interactive');
    }
    if (el.interactiveStdinInput) el.interactiveStdinInput.value = '';
    setInteractiveBadge('idle', 'Running...');
    advanceInteractiveRun();
  }

  function submitInteractiveInputLine() {
    if (interactiveSession.status !== 'waiting_input' || isExecutingPython) return;
    const val = el.interactiveStdinInput ? el.interactiveStdinInput.value : '';
    if (el.interactiveStdinInput) el.interactiveStdinInput.value = '';
    interactiveSession.inputs.push(val);
    advanceInteractiveRun();
  }

  function stopInteractiveRun() {
    if (interactiveSession.status !== 'waiting_input') return;
    interactiveSession.status = 'stopped';
    setInteractiveBadge('stopped', 'Stopped');
    el.interactiveInputForm?.classList.add('hidden');
    if (el.interactiveOutputStream) {
      el.interactiveOutputStream.innerHTML +=
        '<div class="mt-2 text-[11px] text-rose-400 italic">--- Stopped by user ---</div>';
    }
  }

  async function runWithCustomInput() {
    if (isExecutingPython) return;
    if (!pyodideReady) {
      showToast('Python 3 runtime is still loading. Please wait a moment.', 'warning');
      return;
    }

    const code = getEditorCode();
    const stdinText = el.consoleStdin.value;

    isExecutingPython = true;
    el.btnRunCode.disabled = true;
    el.btnSubmitGrade.disabled = true;
    el.consoleExecMeta.textContent = 'Running...';
    switchConsoleTab('run');

    el.consoleStdoutBox.innerHTML = `<div class="text-amber-300 flex items-center gap-2"><span class="w-3 h-3 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></span> Executing Python 3...</div>`;

    try {
      const res = await executePythonCode(code, stdinText, 3.0);
      el.consoleExecMeta.textContent = `${res.elapsed_ms} ms`;

      let html = '';
      if (res.stdout) {
        html += `<div><div class="text-[10px] uppercase tracking-wider text-slate-500 mb-1">stdout</div><pre class="console-output-pre text-emerald-300">${escapeHtml(res.stdout)}</pre></div>`;
      } else if (res.ok) {
        html += `<p class="text-slate-500 italic">(Program finished with no output)</p>`;
      }

      if (!res.ok && res.error) {
        html += `<div class="bg-rose-950/60 border border-rose-500/40 rounded-lg p-2.5"><div class="text-[10px] uppercase tracking-wider text-rose-400 font-semibold mb-1">Python Error Traceback</div><pre class="console-output-pre text-rose-200">${escapeHtml(res.error)}</pre></div>`;
      }

      el.consoleStdoutBox.innerHTML = html;
    } catch (err) {
      el.consoleExecMeta.textContent = 'Error';
      el.consoleStdoutBox.innerHTML = `<div class="bg-rose-950/60 border border-rose-500/40 rounded-lg p-2.5 text-rose-200">${escapeHtml(err.message)}</div>`;
    } finally {
      isExecutingPython = false;
      el.btnRunCode.disabled = false;
      el.btnSubmitGrade.disabled = false;
    }
  }

  function openStudentSubmitModal() {
    const q = getActiveQuestion();
    if (!q) {
      showToast('Please select a published question first.', 'warning');
      return;
    }
    if (!pyodideReady) {
      showToast('Python 3 runtime is not ready yet. Please wait.', 'warning');
      return;
    }
    if (!q.test_cases || q.test_cases.length === 0) {
      showToast('This question has no test cases configured.', 'warning');
      return;
    }

    el.inputStudentName.value = state.session?.name || state.lastStudent.name || '';
    el.inputStudentBigClass.value = state.session?.bigClass || state.lastStudent.bigClass || '';
    el.inputStudentBigClassNo.value = state.session?.bigClassNo || state.lastStudent.bigClassNo || '';
    el.inputStudentSmallClass.value = state.session?.smallClass || state.lastStudent.smallClass || '';
    el.inputStudentSmallClassNo.value = state.session?.smallClassNo || state.lastStudent.smallClassNo || '';
    el.modalStudentSubmit.classList.remove('hidden');
    el.inputStudentName.focus();
  }

  function formatStudentClassLabel(obj) {
    if (!obj) return '';
    const bClass = obj.bigClass || obj.studentClass || '';
    const bNo = obj.bigClassNo || obj.classNo || '';
    const sClass = obj.smallClass || '';
    const sNo = obj.smallClassNo || '';
    const bigPart = bClass ? `${bClass}${bNo ? ` #${bNo}` : ''}` : bNo;
    const smallPart = sClass ? `${sClass}${sNo ? ` #${sNo}` : ''}` : '';
    if (bigPart && smallPart) return `${bigPart} / ${smallPart}`;
    return bigPart || smallPart || '-';
  }

  async function submitAndGrade(studentName, bigClass, bigClassNo, smallClass, smallClassNo) {
    const q = getActiveQuestion();
    if (!q || isExecutingPython) return;

    state.lastStudent = { name: studentName, bigClass, bigClassNo, smallClass, smallClassNo };
    if (state.session && state.session.role === 'student') {
      state.session.name = studentName;
      state.session.bigClass = bigClass;
      state.session.bigClassNo = bigClassNo;
      state.session.smallClass = smallClass;
      state.session.smallClassNo = smallClassNo;
      applySessionUI();
    }
    saveState();

    const code = getEditorCode();
    state.drafts[q.id] = code;

    isExecutingPython = true;
    el.btnRunCode.disabled = true;
    el.btnSubmitGrade.disabled = true;
    switchConsoleTab('results');

    const total = q.test_cases.length;
    el.panelConsoleResults.innerHTML = `
      <div class="flex items-center gap-2 text-sm text-sky-300 py-6 justify-center">
        <div class="w-4 h-4 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
        Running ${total} test cases...
      </div>`;

    const caseResults = [];
    let passedCount = 0;

    try {
      for (let i = 0; i < total; i++) {
        const tc = q.test_cases[i];
        const execRes = await executePythonCode(code, tc.input || '', 3.0);
        const normActual = normalizeOutput(execRes.stdout);
        const normExpected = normalizeOutput(tc.expected_output);
        const passed = execRes.ok && normActual === normExpected;

        if (passed) passedCount++;

        caseResults.push({
          index: i + 1,
          is_hidden: Boolean(tc.is_hidden),
          input: tc.input,
          expected_output: tc.expected_output,
          actual_output: execRes.stdout,
          ok: execRes.ok,
          passed,
          error: execRes.error || '',
          error_type: execRes.error_type || '',
          elapsed_ms: execRes.elapsed_ms
        });
      }

      const score = total > 0 ? Math.round((passedCount / total) * 100) : 0;

      // Save attempt to local gradebook
      const attempt = {
        id: generateId('sub'),
        studentName,
        bigClass,
        bigClassNo,
        smallClass,
        smallClassNo,
        studentEmail: state.session?.email || '',
        questionId: q.id,
        questionTitle: q.title,
        questionSource: q.source || 'teacher',
        score,
        passed: passedCount,
        total,
        timestamp: new Date().toISOString(),
        cloudSynced: false,
        code,
        results: caseResults.map((r) => ({
          index: r.index,
          is_hidden: r.is_hidden,
          passed: r.passed,
          ok: r.ok,
          error_type: r.error_type,
          elapsed_ms: r.elapsed_ms
        }))
      };

      state.gradebook.unshift(attempt);
      saveState();
      broadcastGradebookUpdate(attempt);

      // Push immediately to Teacher's Cloud Database if configured
      let syncNote = '';
      if (hasCloudDatabaseConfigured()) {
        const synced = await pushSubmissionToCloud(attempt);
        syncNote = synced ? ' · Saved to Cloud Database ✓' : ' · Saved locally (cloud sync pending)';
      }

      // Update UI badges & render detailed breakdown
      el.resultsScorePill.classList.remove('hidden');
      el.resultsScorePill.textContent = `${score}%`;
      el.resultsScorePill.className = `px-1.5 py-0.2 rounded text-[10px] font-bold ${
        score === 100
          ? 'bg-emerald-500/20 text-emerald-300'
          : score >= 50
            ? 'bg-amber-500/20 text-amber-300'
            : 'bg-rose-500/20 text-rose-300'
      }`;

      renderGradingResults(attempt, caseResults);
      renderStudentProblem();
      updateTeacherBadges();
      showToast(`Submission saved to gradebook (${score}%)${syncNote}`, score === 100 ? 'success' : 'info');
    } catch (err) {
      el.panelConsoleResults.innerHTML = `<div class="bg-rose-950/60 border border-rose-500/40 rounded-lg p-3 text-xs text-rose-200">${escapeHtml(err.message)}</div>`;
      showToast('Grading interrupted: ' + err.message, 'error');
    } finally {
      isExecutingPython = false;
      el.btnRunCode.disabled = false;
      el.btnSubmitGrade.disabled = false;
    }
  }

  function renderGradingResults(attempt, caseResults) {
    const allPassed = attempt.passed === attempt.total;
    const bannerClass = allPassed
      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
      : 'bg-amber-500/10 border-amber-500/30 text-amber-200';

    const cardsHtml = caseResults
      .map((c) => {
        const statusBadge = c.passed
          ? '<span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">PASS</span>'
          : !c.ok
            ? `<span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">${escapeHtml(c.error_type || 'ERROR')}</span>`
            : '<span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">FAIL</span>';

        if (c.is_hidden) {
          return `
            <div class="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-2">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="text-xs font-semibold text-slate-300">Test Case #${c.index}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700">Hidden</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-[11px] text-slate-500 font-mono">${c.elapsed_ms} ms</span>
                  ${statusBadge}
                </div>
              </div>
              ${
                !c.ok && c.error
                  ? `<div class="bg-rose-950/60 border border-rose-500/30 rounded p-2">
                       <div class="text-[10px] uppercase text-rose-400 font-semibold mb-1">Python Traceback</div>
                       <pre class="console-output-pre text-[11px] font-mono text-rose-200">${escapeHtml(c.error)}</pre>
                     </div>`
                  : `<p class="text-[11px] text-slate-500">Input and expected output are hidden for this test case.</p>`
              }
            </div>`;
        }

        return `
          <div class="bg-slate-900 border ${c.passed ? 'border-emerald-800/40' : 'border-rose-800/50'} rounded-lg p-3 space-y-2.5">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-slate-200">Test Case #${c.index}</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] bg-sky-500/10 text-sky-300 border border-sky-500/20">Visible</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-[11px] text-slate-500 font-mono">${c.elapsed_ms} ms</span>
                ${statusBadge}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] font-mono">
              <div class="bg-slate-950 border border-slate-800 rounded p-2">
                <div class="text-[10px] font-sans uppercase text-slate-500 mb-1">Input</div>
                <pre class="console-output-pre text-slate-300">${escapeHtml(c.input || '(empty)')}</pre>
              </div>
              <div class="bg-slate-950 border border-slate-800 rounded p-2">
                <div class="text-[10px] font-sans uppercase text-slate-500 mb-1">Expected Output</div>
                <pre class="console-output-pre text-emerald-300">${escapeHtml(c.expected_output)}</pre>
              </div>
              <div class="bg-slate-950 border border-slate-800 rounded p-2">
                <div class="text-[10px] font-sans uppercase text-slate-500 mb-1">Actual Output</div>
                <pre class="console-output-pre ${c.passed ? 'text-emerald-300' : 'text-amber-300'}">${escapeHtml(c.actual_output || '(no stdout)')}</pre>
              </div>
            </div>

            ${
              !c.ok && c.error
                ? `<div class="bg-rose-950/60 border border-rose-500/30 rounded p-2">
                     <div class="text-[10px] uppercase text-rose-400 font-semibold mb-1">Python Traceback</div>
                     <pre class="console-output-pre text-[11px] font-mono text-rose-200">${escapeHtml(c.error)}</pre>
                   </div>`
                : ''
            }
          </div>`;
      })
      .join('');

    el.panelConsoleResults.innerHTML = `
      <div class="rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-2 ${bannerClass}">
        <div>
          <div class="text-sm font-bold">
            Score: ${attempt.score}% (${attempt.passed} / ${attempt.total} Test Cases Passed)
          </div>
          <div class="text-xs opacity-80">
            Saved for ${escapeHtml(attempt.studentName)} (${escapeHtml(formatStudentClassLabel(attempt))}) · ${escapeHtml(formatTimestamp(attempt.timestamp))}${
              attempt.cloudSynced
                ? ' · <span class="font-semibold text-emerald-300">Saved to Cloud Database</span>'
                : hasCloudDatabaseConfigured()
                  ? ' · <span class="text-amber-300">Saved locally (cloud sync pending)</span>'
                  : ''
            }
          </div>
        </div>
        <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/25">
          ${allPassed ? 'All Cases Passed!' : 'Review Failed Cases Below'}
        </span>
      </div>
      <div class="space-y-2.5">${cardsHtml}</div>
    `;
  }

  // --------------------------------------------------------------------------
  // 10. AI QUESTION GENERATOR (STRICT STRUCTURED JSON + MOCK / LIVE HOOK)
  // --------------------------------------------------------------------------

  /**
   * Validates that an AI-generated (or imported) question strictly matches the
   * required JSON shape and stays within HKDSE ICT Core D syllabus rules.
   */
  function validateQuestionPayload(raw) {
    if (!raw || typeof raw !== 'object') {
      throw new Error('Generated payload is not a JSON object.');
    }
    const requiredStrings = [
      'title',
      'topic',
      'description',
      'input_spec',
      'output_spec',
      'sample_input',
      'sample_output',
      'starter_code'
    ];
    for (const field of requiredStrings) {
      if (typeof raw[field] !== 'string' || raw[field].trim() === '') {
        throw new Error(`Missing or empty string field: "${field}"`);
      }
    }
    if (!ALLOWED_TOPICS.includes(raw.topic)) {
      raw.topic = 'Combined';
    }
    if (!Array.isArray(raw.test_cases) || raw.test_cases.length === 0) {
      throw new Error('Field "test_cases" must be a non-empty array.');
    }

    const sanitizedCases = raw.test_cases.map((tc, idx) => {
      if (!tc || typeof tc.input !== 'string' || typeof tc.expected_output !== 'string') {
        throw new Error(`Invalid test case at index ${idx}.`);
      }
      return {
        input: tc.input,
        expected_output: tc.expected_output,
        is_hidden: Boolean(tc.is_hidden)
      };
    });

    // Basic syllabus safety check on starter_code
    const forbiddenPatterns = [/\bclass\s+\w+/, /\bimport\s+/, /\bopen\s*\(/];
    for (const pat of forbiddenPatterns) {
      if (pat.test(raw.starter_code)) {
        throw new Error('Generated starter_code violated HKDSE ICT Core D syllabus constraints.');
      }
    }

    return {
      id: generateId('ai'),
      title: raw.title.trim(),
      topic: raw.topic,
      status: 'Published',
      isStarter: false,
      description: raw.description.trim(),
      input_spec: raw.input_spec.trim(),
      output_spec: raw.output_spec.trim(),
      sample_input: raw.sample_input,
      sample_output: raw.sample_output,
      starter_code: raw.starter_code,
      solution_code: typeof raw.solution_code === 'string' ? raw.solution_code : '',
      test_cases: sanitizedCases
    };
  }

  /**
   * ============================================================================
   * HOW TO WIRE UP A REAL AI QUESTION GENERATOR ENDPOINT LATER:
   * ============================================================================
   * 1. Either configure an OpenAI-compatible endpoint in the UI Settings gear
   *    button (stored in `state.aiConfig`), OR replace `callMockAIGenerator`
   *    below with your own `fetch(...)` call to your serverless proxy / Gemini /
   *    OpenAI endpoint.
   * 2. Ensure the model returns ONLY strict JSON matching this exact shape:
   *    {
   *      "title": "...",
   *      "topic": "1D Lists | For Loops | While Loops | Combined",
   *      "description": "...",
   *      "input_spec": "...",
   *      "output_spec": "...",
   *      "sample_input": "...",
   *      "sample_output": "...",
   *      "starter_code": "...",
   *      "test_cases": [{ "input": "...", "expected_output": "...", "is_hidden": false }]
   *    }
   * 3. Enforce HKDSE ICT Compulsory Part D topics only in the system prompt
   *    (1D lists, for/while loops, if/elif/else, basic strings, input/print;
   *    NO recursion, OOP, dicts, sets, third-party libraries, or file I/O).
   * ============================================================================
   */
  async function fetchQuestionFromAIEndpoint(topicFilter) {
    const { endpoint, apiKey, model } = state.aiConfig || {};

    // Path A: Real AI endpoint if configured by teacher in AI Settings modal
    if (endpoint && endpoint.trim()) {
      const targetTopic =
        topicFilter === 'All'
          ? 'any of: 1D Lists, For Loops, While Loops, Combined'
          : topicFilter;

      const systemPrompt =
        'You are an HKDSE ICT Compulsory Part D Python question author. ' +
        'Strictly use ONLY: 1D lists, for loops, while loops (including sentinel loops), if/elif/else, ' +
        'logical operators (and/or/not), basic string operations (len/indexing/slicing), and input()/print(). ' +
        'FORBIDDEN: recursion, classes/OOP, dictionaries, sets, advanced comprehensions, third-party libraries, file I/O. ' +
        'Return ONLY valid JSON with keys: title, topic, description, input_spec, output_spec, sample_input, sample_output, starter_code, solution_code, test_cases (4-5 items with input, expected_output, is_hidden).';

      const userPrompt = `Create one brand-new Hong Kong secondary school context Python coding problem for topic: ${targetTopic}. Ensure all test_cases expected_output values are 100% mathematically verified.`;

      const rawEndpoint = endpoint.trim();
      const targetModel = (model || 'gemini-4-hydrogen').trim();
      const isNativeGemini =
        rawEndpoint.includes(':generateContent') ||
        (rawEndpoint.includes('generativelanguage.googleapis.com') && !rawEndpoint.includes('/openai/'));

      let resp;
      if (isNativeGemini) {
        // Native Gemini REST API (supports AQ. Authorization keys via x-goog-api-key)
        const geminiUrl = rawEndpoint.includes(':generateContent')
          ? rawEndpoint.replace('{model}', targetModel)
          : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent`;

        const headers = { 'Content-Type': 'application/json' };
        if (apiKey) headers['x-goog-api-key'] = apiKey;

        resp = await fetch(geminiUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
            generationConfig: {
              temperature: 0.7,
              responseMimeType: 'application/json'
            }
          })
        });
      } else {
        // OpenAI-compatible Chat Completions endpoint
        const headers = { 'Content-Type': 'application/json' };
        if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

        resp = await fetch(rawEndpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: targetModel,
            temperature: 0.7,
            response_format: { type: 'json_object' },
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ]
          })
        });
      }

      if (!resp.ok) {
        let errMsg = `AI API returned HTTP ${resp.status}`;
        try {
          const errText = await resp.text();
          try {
            const errBody = JSON.parse(errText);
            const apiMsg = errBody?.error?.message || (Array.isArray(errBody) && errBody[0]?.error?.message);
            if (apiMsg) errMsg += `: ${apiMsg}`;
          } catch {
            if (errText) errMsg += `: ${errText.slice(0, 180)}`;
          }
        } catch {}
        throw new Error(errMsg);
      }

      const data = await resp.json();
      let content = isNativeGemini
        ? data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('')
        : data?.choices?.[0]?.message?.content;

      if (!content) throw new Error('Unexpected AI response format.');
      content = content.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
      return JSON.parse(content);
    }

    // Path B: Built-in Offline Mock AI Question Generator (zero backend required)
    return callMockAIGenerator(topicFilter);
  }

  async function callMockAIGenerator(topicFilter) {
    // Simulate realistic brief AI generation delay
    await new Promise((r) => setTimeout(r, 450));

    const existingTitles = new Set(state.questions.map((q) => q.title));
    const pool =
      topicFilter === 'All'
        ? MOCK_AI_QUESTION_BANK
        : MOCK_AI_QUESTION_BANK.filter((q) => q.topic === topicFilter);

    // Prefer a question not already in state.questions
    let candidate = pool.find((q) => !existingTitles.has(q.title));
    if (!candidate) {
      candidate = pool[mockBankCursor % pool.length];
      mockBankCursor++;
      // Clone and distinguish title if already present
      const variantNum = state.questions.filter((q) => q.title.startsWith(candidate.title)).length + 1;
      return {
        ...JSON.parse(JSON.stringify(candidate)),
        title: `${candidate.title} (Variant #${variantNum})`
      };
    }

    return JSON.parse(JSON.stringify(candidate));
  }

  async function handleGenerateNewQuestion() {
    const topicFilter = el.aiTopicSelect.value || 'All';
    el.btnAiGenerate.disabled = true;
    el.btnAiGenerateLabel.textContent = 'Generating...';
    if (el.btnQuickAiGenerate) el.btnQuickAiGenerate.disabled = true;

    try {
      const rawJson = await fetchQuestionFromAIEndpoint(topicFilter);
      const newQuestion = validateQuestionPayload(rawJson);

      if (state.role === 'teacher') {
        const targetSource = el.teacherAiTarget?.value === 'ai_teacher' ? 'ai_teacher' : 'teacher';
        newQuestion.source = targetSource;
        newQuestion.status = 'Published';
        state.questions.push(newQuestion);
        state.activeTeacherQuestionId = newQuestion.id;
        if (targetSource === 'ai_teacher') {
          state.activeAiTeacherQuestionId = newQuestion.id;
        } else {
          state.activeQuestionId = newQuestion.id;
        }
        teacherEditingDraft = JSON.parse(JSON.stringify(newQuestion));
        teacherFormDirty = false;
        state.teacherTab = targetSource === 'ai_teacher' ? 'ai_questions' : 'questions';
        saveState();
        renderTeacherWorkspace();
        publishTeacherPackToGitHub(true);
        const destLabel = targetSource === 'ai_teacher' ? "2. Teacher's AI Questions" : "1. Teacher's Questions";
        showToast(`Generated "${newQuestion.title}" -> ${destLabel}`, 'success');
      } else {
        newQuestion.source = 'ai_student';
        newQuestion.ownerEmail = (state.session?.email || '').trim().toLowerCase();
        state.questions.push(newQuestion);
        state.studentSection = 'ai';
        state.aiSubSection = 'mine';
        state.activeAiQuestionId = newQuestion.id;
        if (state.studentTopicFilter !== 'All' && state.studentTopicFilter !== newQuestion.topic) {
          state.studentTopicFilter = 'All';
        }
        saveState();
        switchStudentSection('ai');
        pushStudentAiQuestionToFirebase(newQuestion);
        showToast(`Generated "${newQuestion.title}" [${newQuestion.topic}] (saved to My AI Questions)`, 'success');
      }
      updateTeacherBadges();
    } catch (err) {
      console.error('Question generation error:', err);
      showToast(`Generation failed: ${err.message}`, 'error');
    } finally {
      el.btnAiGenerate.disabled = false;
      el.btnAiGenerateLabel.textContent = 'Generate New Question';
      if (el.btnQuickAiGenerate) el.btnQuickAiGenerate.disabled = false;
    }
  }

  // --------------------------------------------------------------------------
  // 11. TEACHER MODE: QUESTION MANAGER, TEST CASE BUILDER & GRADEBOOK
  // --------------------------------------------------------------------------
  function getTeacherQuestions() {
    return state.questions.filter((q) => q.source !== 'ai_student');
  }

  function getTeacherMainQuestions() {
    return state.questions.filter((q) => q.source !== 'ai_student' && q.source !== 'ai_teacher');
  }

  function getTeacherManagedAiQuestions() {
    return state.questions.filter((q) => q.source === 'ai_teacher');
  }

  function getActiveTabTeacherQuestions() {
    return state.teacherTab === 'ai_questions'
      ? getTeacherManagedAiQuestions()
      : getTeacherMainQuestions();
  }

  function updateTeacherBadges() {
    el.teacherQCount.textContent = getTeacherMainQuestions().length;
    if (el.teacherAiQCount) el.teacherAiQCount.textContent = getTeacherManagedAiQuestions().length;
    el.teacherGbCount.textContent = state.gradebook.length;
  }

  function switchTeacherTab(tab) {
    state.teacherTab = tab;
    saveState();

    const inactiveMain =
      'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-400 hover:text-white bg-slate-800/70 transition flex items-center gap-2';

    if (tab === 'questions' || tab === 'ai_questions') {
      const isAiTab = tab === 'ai_questions';
      el.tabTeacherQuestions.className = !isAiTab
        ? 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-sky-600 text-white transition flex items-center gap-2'
        : inactiveMain;
      if (el.tabTeacherAi) {
        el.tabTeacherAi.className = isAiTab
          ? 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-violet-600 text-white transition flex items-center gap-2'
          : inactiveMain;
      }
      el.tabTeacherGradebook.className = inactiveMain;
      if (el.teacherAiTarget) {
        el.teacherAiTarget.value = isAiTab ? 'ai_teacher' : 'teacher';
      }
      el.teacherQuestionsPanel.classList.remove('hidden');
      el.teacherGradebookPanel.classList.add('hidden');
      renderTeacherQuestionManager();
    } else {
      el.tabTeacherGradebook.className =
        'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-sky-600 text-white transition flex items-center gap-2';
      el.tabTeacherQuestions.className = inactiveMain;
      if (el.tabTeacherAi) el.tabTeacherAi.className = inactiveMain;
      el.teacherQuestionsPanel.classList.add('hidden');
      el.teacherGradebookPanel.classList.remove('hidden');
      renderGradebookView();
      syncGradebookFromCloud(true);
    }
  }

  function renderTeacherWorkspace() {
    updateTeacherBadges();
    switchTeacherTab(state.teacherTab || 'questions');
  }

  function ensureTeacherDraft() {
    const teacherQs = getActiveTabTeacherQuestions();
    let q = teacherQs.find((item) => item.id === state.activeTeacherQuestionId);
    if (!q && teacherQs.length > 0) {
      q = teacherQs[0];
      state.activeTeacherQuestionId = q.id;
    }
    if (!q) {
      teacherEditingDraft = null;
      return null;
    }
    if (!teacherEditingDraft || teacherEditingDraft.id !== q.id) {
      teacherEditingDraft = JSON.parse(JSON.stringify(q));
      teacherFormDirty = false;
    }
    return teacherEditingDraft;
  }

  function renderTeacherQuestionList() {
    const query = (el.teacherSearchQ.value || '').trim().toLowerCase();
    const isAiTab = state.teacherTab === 'ai_questions';

    const list = getActiveTabTeacherQuestions().filter(
      (q) =>
        !query ||
        q.title.toLowerCase().includes(query) ||
        q.topic.toLowerCase().includes(query)
    );

    if (list.length === 0) {
      el.teacherQuestionList.innerHTML = isAiTab
        ? `<div class="text-xs text-slate-400 p-4 text-center space-y-2">
             <p class="font-medium text-slate-300">No Teacher's AI Questions yet</p>
             <p class="text-[11px] text-slate-500">Click <strong>Generate New Question</strong> above to create AI questions for students' AI Self-Practice.</p>
           </div>`
        : `<p class="text-xs text-slate-500 p-4 text-center">No matching questions.</p>`;
      return;
    }

    el.teacherQuestionList.innerHTML = list
      .map((q) => {
        const isSelected = q.id === state.activeTeacherQuestionId;
        const isPublished = q.status === 'Published';
        const isAiTeacher = q.source === 'ai_teacher';
        return `
          <div data-q-id="${escapeHtml(q.id)}"
               class="teacher-q-card cursor-pointer rounded-xl border p-3 transition ${
                 isSelected
                   ? 'bg-sky-950/40 border-sky-500/60 shadow-sm'
                   : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
               }">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h4 class="text-xs sm:text-sm font-semibold text-white truncate">${escapeHtml(q.title)}</h4>
                <div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-medium border ${getTopicBadgeClass(q.topic)}">
                    ${escapeHtml(q.topic)}
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                    isAiTeacher
                      ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                      : 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                  }">
                    ${isAiTeacher ? 'AI Practice' : "Teacher's Qs"}
                  </span>
                  <span class="text-[11px] text-slate-400">${q.test_cases.length} cases</span>
                </div>
              </div>
              <button type="button"
                      data-action="toggle-status"
                      data-id="${escapeHtml(q.id)}"
                      title="Toggle Published / Draft"
                      class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold border transition ${
                        isPublished
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/25'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                      }">
                ${isPublished ? 'Published' : 'Draft'}
              </button>
            </div>
            <div class="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-slate-800/80 text-[11px]">
              <button type="button" data-action="view-solution" data-id="${escapeHtml(q.id)}" class="text-amber-400 hover:text-amber-300 font-medium">Solution</button>
              <span class="text-slate-700">·</span>
              <button type="button" data-action="duplicate-q" data-id="${escapeHtml(q.id)}" class="text-sky-400 hover:text-sky-300 font-medium">Duplicate</button>
              <span class="text-slate-700">·</span>
              <button type="button" data-action="delete-q" data-id="${escapeHtml(q.id)}" class="text-rose-400 hover:text-rose-300 font-medium">Delete</button>
            </div>
          </div>`;
      })
      .join('');

    // Wire events via delegation
    el.teacherQuestionList.querySelectorAll('.teacher-q-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-action]');
        const qid = card.dataset.qId;
        if (actionBtn) {
          e.stopPropagation();
          const action = actionBtn.dataset.action;
          if (action === 'toggle-status') toggleQuestionStatus(qid);
          else if (action === 'view-solution') {
            const targetQ = state.questions.find((item) => item.id === qid);
            if (targetQ) openSolutionModal(targetQ, 'teacher');
          }
          else if (action === 'duplicate-q') duplicateQuestion(qid);
          else if (action === 'delete-q') deleteQuestion(qid);
          return;
        }
        selectTeacherQuestion(qid);
      });
    });
  }

  function selectTeacherQuestion(qid) {
    state.activeTeacherQuestionId = qid;
    const q = state.questions.find((item) => item.id === qid);
    teacherEditingDraft = q ? JSON.parse(JSON.stringify(q)) : null;
    teacherFormDirty = false;
    saveState();
    renderTeacherQuestionManager();
  }

  function toggleQuestionStatus(qid) {
    const q = state.questions.find((item) => item.id === qid);
    if (!q) return;
    q.status = q.status === 'Published' ? 'Draft' : 'Published';
    if (teacherEditingDraft && teacherEditingDraft.id === qid) {
      teacherEditingDraft.status = q.status;
    }
    saveState();
    renderTeacherQuestionManager();
    showToast(`Marked "${q.title}" as ${q.status}.`, 'info');
    publishTeacherPackToGitHub(true);
  }

  function duplicateQuestion(qid) {
    const q = state.questions.find((item) => item.id === qid);
    if (!q) return;
    const copy = JSON.parse(JSON.stringify(q));
    copy.id = generateId('q');
    copy.title = `${q.title} (Copy)`;
    copy.status = 'Draft';
    copy.isStarter = false;
    state.questions.push(copy);
    state.activeTeacherQuestionId = copy.id;
    teacherEditingDraft = JSON.parse(JSON.stringify(copy));
    teacherFormDirty = false;
    saveState();
    updateTeacherBadges();
    renderTeacherQuestionManager();
    showToast('Question duplicated as Draft.', 'success');
  }

  async function deleteQuestion(qid) {
    if (state.questions.length <= 1) {
      showToast('At least 1 question must remain in the platform.', 'warning');
      return;
    }
    const q = state.questions.find((item) => item.id === qid);
    if (!q) return;
    const ok = await showConfirm(
      'Delete Question',
      `Are you sure you want to delete "${q.title}"? Existing gradebook records will stay intact.`,
      'Delete'
    );
    if (!ok) return;

    state.questions = state.questions.filter((item) => item.id !== qid);
    delete state.drafts[qid];
    if (state.activeTeacherQuestionId === qid) {
      state.activeTeacherQuestionId = getActiveTabTeacherQuestions()[0]?.id || null;
      teacherEditingDraft = null;
    }
    if (state.activeQuestionId === qid) {
      state.activeQuestionId = getPublishedQuestions()[0]?.id || null;
    }
    if (state.activeAiTeacherQuestionId === qid) {
      state.activeAiTeacherQuestionId = getTeacherAiPracticeQuestions()[0]?.id || null;
    }
    saveState();
    updateTeacherBadges();
    renderTeacherQuestionManager();
    showToast('Question deleted.', 'info');
    publishTeacherPackToGitHub(true);
  }

  function createBlankQuestion() {
    const isAiTab = state.teacherTab === 'ai_questions';
    const newQ = {
      id: generateId('q'),
      source: isAiTab ? 'ai_teacher' : 'teacher',
      title: 'Untitled Core D Question',
      topic: '1D Lists',
      status: 'Draft',
      isStarter: false,
      description: 'Describe the Hong Kong school scenario and task requirements here.',
      input_spec: 'Describe each line of input() here.',
      output_spec: 'Describe the exact expected print() output here.',
      sample_input: '3\n10\n20\n30',
      sample_output: '60',
      starter_code: '# HKDSE ICT Core D\nn = int(input())\n# TODO: Write your solution\n',
      solution_code: '# HKDSE ICT Core D (Model Solution)\nn = int(input())\ntotal = 0\nfor i in range(n):\n    total += int(input())\nprint(total)\n',
      test_cases: [
        { input: '3\n10\n20\n30', expected_output: '60', is_hidden: false },
        { input: '1\n5', expected_output: '5', is_hidden: true }
      ]
    };
    state.questions.push(newQ);
    state.activeTeacherQuestionId = newQ.id;
    teacherEditingDraft = JSON.parse(JSON.stringify(newQ));
    teacherFormDirty = false;
    saveState();
    updateTeacherBadges();
    switchTeacherTab(isAiTab ? 'ai_questions' : 'questions');
    showToast(`Created new Draft in ${isAiTab ? "2. Teacher's AI Questions" : "1. Teacher's Questions"}.`, 'success');
  }

  function renderTeacherQuestionManager() {
    renderTeacherQuestionList();
    const draft = ensureTeacherDraft();

    if (!draft) {
      const isAiTab = state.teacherTab === 'ai_questions';
      el.teacherEditorPane.innerHTML = isAiTab
        ? `<div class="max-w-lg mx-auto mt-10 bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-3">
             <p class="text-sm font-semibold text-white">Part 2: Teacher's AI Questions (AI Self-Practice)</p>
             <p class="text-xs text-slate-400 leading-relaxed">
               Generate HKDSE Core D questions using AI here, review or edit their test cases, and click <strong>Publish Live to Students</strong> so all students receive them under <strong>AI Self-Practice → Teacher's AI Practice</strong>.
             </p>
             <button type="button" id="btn-empty-teacher-ai-gen"
                     class="px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-violet-600 to-sky-600 hover:from-violet-500 hover:to-sky-500 text-white shadow transition">
               Generate AI Question Now
             </button>
           </div>`
        : `<p class="text-sm text-slate-400">Select or create a question to edit.</p>`;
      document.getElementById('btn-empty-teacher-ai-gen')?.addEventListener('click', () => {
        if (el.teacherAiTarget) el.teacherAiTarget.value = 'ai_teacher';
        handleGenerateNewQuestion();
      });
      return;
    }

    const testCasesRows = draft.test_cases
      .map(
        (tc, idx) => `
      <tr class="border-b border-slate-800 align-top bg-slate-950/40">
        <td class="p-2.5 text-xs font-mono text-slate-400 w-10">#${idx + 1}</td>
        <td class="p-2.5">
          <textarea data-tc-idx="${idx}" data-tc-field="input" rows="3"
                    class="w-full bg-slate-900 border border-slate-700 rounded-md p-2 font-mono text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500">${escapeHtml(tc.input)}</textarea>
        </td>
        <td class="p-2.5">
          <textarea data-tc-idx="${idx}" data-tc-field="expected_output" rows="3"
                    class="w-full bg-slate-900 border border-slate-700 rounded-md p-2 font-mono text-xs text-emerald-300 focus:outline-none focus:ring-1 focus:ring-sky-500">${escapeHtml(tc.expected_output)}</textarea>
        </td>
        <td class="p-2.5 text-center w-20">
          <label class="inline-flex items-center gap-1.5 cursor-pointer mt-2">
            <input type="checkbox" data-tc-idx="${idx}" data-tc-field="is_hidden" ${tc.is_hidden ? 'checked' : ''}
                   class="rounded bg-slate-800 border-slate-600 text-sky-500 focus:ring-sky-500" />
            <span class="text-xs text-slate-300">Hidden</span>
          </label>
        </td>
        <td class="p-2.5 w-28">
          <div class="flex items-center justify-end gap-1 mt-1">
            <button type="button" data-tc-action="up" data-tc-idx="${idx}" ${idx === 0 ? 'disabled' : ''}
                    title="Move Up"
                    class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs disabled:opacity-30">↑</button>
            <button type="button" data-tc-action="down" data-tc-idx="${idx}" ${idx === draft.test_cases.length - 1 ? 'disabled' : ''}
                    title="Move Down"
                    class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs disabled:opacity-30">↓</button>
            <button type="button" data-tc-action="delete" data-tc-idx="${idx}"
                    title="Delete Test Case"
                    class="px-2 py-1 rounded bg-rose-950/70 hover:bg-rose-900 text-rose-300 text-xs">✕</button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    el.teacherEditorPane.innerHTML = `
      <div class="max-w-5xl mx-auto space-y-6">
        <!-- Header & Save Bar -->
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <h2 class="text-base sm:text-lg font-bold text-white">Edit Question &amp; Test Cases</h2>
            <p class="text-xs text-slate-400">
              ${teacherFormDirty ? '<span class="text-amber-400 font-semibold">● Unsaved changes</span>' : 'All changes saved'}
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button id="btn-teacher-view-solution" type="button"
                    class="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 transition">
              View Solution
            </button>
            <button id="btn-teacher-preview" type="button"
                    class="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">
              Open in Student Mode
            </button>
            <button id="btn-teacher-save-q" type="button"
                    class="px-4 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white shadow-sm transition">
              Save Question
            </button>
          </div>
        </div>

        <!-- Metadata Row -->
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div class="md:col-span-2">
            <label class="block text-xs font-medium text-slate-300 mb-1">Question Title</label>
            <input id="tq-title" type="text" value="${escapeHtml(draft.title)}"
                   class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-300 mb-1">Student Section</label>
            <select id="tq-source" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500">
              <option value="teacher" ${draft.source !== 'ai_teacher' ? 'selected' : ''}>Teacher's Questions</option>
              <option value="ai_teacher" ${draft.source === 'ai_teacher' ? 'selected' : ''}>AI Self-Practice (Teacher)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-300 mb-1">Core D Topic</label>
            <select id="tq-topic" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500">
              ${ALLOWED_TOPICS.map(
                (t) => `<option value="${escapeHtml(t)}" ${draft.topic === t ? 'selected' : ''}>${escapeHtml(t)}</option>`
              ).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-300 mb-1">Visibility Status</label>
            <select id="tq-status" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500">
              <option value="Published" ${draft.status === 'Published' ? 'selected' : ''}>Published (Visible to Students)</option>
              <option value="Draft" ${draft.status === 'Draft' ? 'selected' : ''}>Draft (Hidden from Students)</option>
            </select>
          </div>
        </div>

        <!-- Problem Description -->
        <div>
          <label class="block text-xs font-medium text-slate-300 mb-1">Problem Description</label>
          <textarea id="tq-description" rows="5"
                    class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500">${escapeHtml(draft.description)}</textarea>
        </div>

        <!-- I/O Specs -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-slate-300 mb-1">Input Specification</label>
            <textarea id="tq-input-spec" rows="3"
                      class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs sm:text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500">${escapeHtml(draft.input_spec)}</textarea>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-300 mb-1">Output Specification</label>
            <textarea id="tq-output-spec" rows="3"
                      class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs sm:text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500">${escapeHtml(draft.output_spec)}</textarea>
          </div>
        </div>

        <!-- Sample I/O -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-slate-300 mb-1">Sample Input</label>
            <textarea id="tq-sample-input" rows="4"
                      class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 font-mono text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500">${escapeHtml(draft.sample_input)}</textarea>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-300 mb-1">Sample Output</label>
            <textarea id="tq-sample-output" rows="4"
                      class="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 font-mono text-xs text-emerald-300 focus:outline-none focus:ring-2 focus:ring-sky-500">${escapeHtml(draft.sample_output)}</textarea>
          </div>
        </div>

        <!-- Starter Code -->
        <div>
          <label class="block text-xs font-medium text-slate-300 mb-1">Starter Code Template (Python 3)</label>
          <textarea id="tq-starter-code" rows="8" spellcheck="false"
                    class="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 font-mono text-xs text-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-500">${escapeHtml(draft.starter_code)}</textarea>
        </div>

        <!-- Model Solution -->
        <div>
          <label class="block text-xs font-medium text-slate-300 mb-1">Model Solution (Python 3)</label>
          <textarea id="tq-solution-code" rows="8" spellcheck="false" placeholder="# Write the reference Python 3 solution here..."
                    class="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 font-mono text-xs text-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500">${escapeHtml(draft.solution_code || '')}</textarea>
        </div>

        <!-- Test Case Builder Table -->
        <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div class="px-4 py-3 bg-slate-800/60 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 class="text-sm font-semibold text-white">Test Case Builder (${draft.test_cases.length})</h3>
              <p class="text-[11px] text-slate-400">Add, edit, reorder, or mark test cases as hidden.</p>
            </div>
            <button id="btn-add-testcase" type="button"
                    class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition">
              + Add Test Case
            </button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-900 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <th class="p-2.5">#</th>
                  <th class="p-2.5">Standard Input</th>
                  <th class="p-2.5">Expected Output</th>
                  <th class="p-2.5 text-center">Visibility</th>
                  <th class="p-2.5 text-right">Reorder / Delete</th>
                </tr>
              </thead>
              <tbody id="testcase-builder-tbody">
                ${testCasesRows || '<tr><td colspan="5" class="p-4 text-center text-xs text-slate-500">No test cases yet. Click "+ Add Test Case".</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="flex justify-end pb-4">
          <button id="btn-teacher-save-q-bottom" type="button"
                  class="px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white shadow-md transition">
            Save Changes
          </button>
        </div>
      </div>
    `;

    // Bind field listeners to keep teacherEditingDraft synced
    const syncField = (id, key) => {
      const node = document.getElementById(id);
      if (!node) return;
      const handler = () => {
        teacherEditingDraft[key] = node.value;
        teacherFormDirty = true;
      };
      node.addEventListener('input', handler);
      if (node.tagName === 'SELECT') {
        node.addEventListener('change', () => {
          handler();
          if (key === 'status' || key === 'source') {
            saveTeacherQuestion();
          }
        });
      }
    };
    syncField('tq-title', 'title');
    syncField('tq-source', 'source');
    syncField('tq-topic', 'topic');
    syncField('tq-status', 'status');
    syncField('tq-description', 'description');
    syncField('tq-input-spec', 'input_spec');
    syncField('tq-output-spec', 'output_spec');
    syncField('tq-sample-input', 'sample_input');
    syncField('tq-sample-output', 'sample_output');
    syncField('tq-starter-code', 'starter_code');
    syncField('tq-solution-code', 'solution_code');

    // Allow Tab key inside starter & solution code textareas
    const enableTabIndent = (id, key) => {
      const textarea = document.getElementById(id);
      textarea?.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          textarea.value =
            textarea.value.substring(0, start) + '    ' + textarea.value.substring(end);
          textarea.selectionStart = textarea.selectionEnd = start + 4;
          teacherEditingDraft[key] = textarea.value;
          teacherFormDirty = true;
        }
      });
    };
    enableTabIndent('tq-starter-code', 'starter_code');
    enableTabIndent('tq-solution-code', 'solution_code');

    // Test case inputs
    const tbody = document.getElementById('testcase-builder-tbody');
    tbody?.addEventListener('input', (e) => {
      const idx = Number(e.target.dataset.tcIdx);
      const field = e.target.dataset.tcField;
      if (Number.isInteger(idx) && field && teacherEditingDraft.test_cases[idx]) {
        teacherEditingDraft.test_cases[idx][field] =
          e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        teacherFormDirty = true;
      }
    });
    tbody?.addEventListener('change', (e) => {
      const idx = Number(e.target.dataset.tcIdx);
      const field = e.target.dataset.tcField;
      if (Number.isInteger(idx) && field === 'is_hidden' && teacherEditingDraft.test_cases[idx]) {
        teacherEditingDraft.test_cases[idx].is_hidden = e.target.checked;
        teacherFormDirty = true;
      }
    });

    tbody?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tc-action]');
      if (!btn) return;
      const idx = Number(btn.dataset.tcIdx);
      const action = btn.dataset.tcAction;
      const cases = teacherEditingDraft.test_cases;

      if (action === 'up' && idx > 0) {
        [cases[idx - 1], cases[idx]] = [cases[idx], cases[idx - 1]];
      } else if (action === 'down' && idx < cases.length - 1) {
        [cases[idx], cases[idx + 1]] = [cases[idx + 1], cases[idx]];
      } else if (action === 'delete') {
        if (cases.length <= 1) {
          showToast('A question must have at least 1 test case.', 'warning');
          return;
        }
        cases.splice(idx, 1);
      }
      teacherFormDirty = true;
      renderTeacherQuestionManager();
    });

    document.getElementById('btn-add-testcase')?.addEventListener('click', () => {
      teacherEditingDraft.test_cases.push({
        input: '',
        expected_output: '',
        is_hidden: false
      });
      teacherFormDirty = true;
      renderTeacherQuestionManager();
    });

    const saveHandler = () => saveTeacherQuestion();
    document.getElementById('btn-teacher-save-q')?.addEventListener('click', saveHandler);
    document.getElementById('btn-teacher-save-q-bottom')?.addEventListener('click', saveHandler);
    document.getElementById('btn-teacher-view-solution')?.addEventListener('click', () => {
      openSolutionModal(teacherEditingDraft, 'teacher');
    });

    document.getElementById('btn-teacher-preview')?.addEventListener('click', () => {
      if (teacherFormDirty) saveTeacherQuestion();
      if (teacherEditingDraft.status !== 'Published') {
        showToast('Question is currently Draft; publishing it so you can test in Student Mode.', 'info');
        const q = state.questions.find((item) => item.id === teacherEditingDraft.id);
        if (q) q.status = 'Published';
      }
      if (teacherEditingDraft.source === 'ai_teacher') {
        state.studentSection = 'ai';
        state.aiSubSection = 'teacher';
        state.activeAiTeacherQuestionId = teacherEditingDraft.id;
      } else {
        state.studentSection = 'teacher';
        state.activeQuestionId = teacherEditingDraft.id;
      }
      saveState();
      switchRole('student');
      switchStudentSection(state.studentSection);
    });
  }

  function saveTeacherQuestion(skipAutoPublish = false) {
    if (!teacherEditingDraft) return false;
    if (!teacherEditingDraft.title.trim()) {
      showToast('Question title cannot be empty.', 'error');
      return false;
    }
    if (teacherEditingDraft.test_cases.length === 0) {
      showToast('Please add at least 1 test case.', 'error');
      return false;
    }

    const idx = state.questions.findIndex((q) => q.id === teacherEditingDraft.id);
    if (idx !== -1) {
      state.questions[idx] = JSON.parse(JSON.stringify(teacherEditingDraft));
      teacherFormDirty = false;
      const desiredTab = teacherEditingDraft.source === 'ai_teacher' ? 'ai_questions' : 'questions';
      if (state.teacherTab !== 'gradebook' && state.teacherTab !== desiredTab) {
        state.teacherTab = desiredTab;
      }
      saveState();
      updateTeacherBadges();
      switchTeacherTab(state.teacherTab);
      showToast('Question and test cases saved!', 'success');
      if (!skipAutoPublish) {
        publishTeacherPackToGitHub(true);
      }
      return true;
    }
    return false;
  }

  // --------------------------------------------------------------------------
  // TEACHER GRADEBOOK VIEW, CLASS FILTERS & CLOUD SYNC
  // --------------------------------------------------------------------------
  const APPS_SCRIPT_TEMPLATE = [
    '// Paste into Google Sheets -> Extensions -> Apps Script -> Deploy as Web App',
    'const SHEET_NAME = "Submissions";',
    'const TEACHER_KEY = ""; // Optional: match "Teacher Read Key" in Access Settings',
    '',
    'function getSheet_() {',
    '  const ss = SpreadsheetApp.getActiveSpreadsheet();',
    '  let sh = ss.getSheetByName(SHEET_NAME);',
    '  if (!sh) {',
    '    sh = ss.insertSheet(SHEET_NAME);',
    '    sh.appendRow(["id","timestamp","studentName","bigClass","bigClassNo","smallClass","smallClassNo","studentEmail","questionId","questionTitle","questionSource","score","passed","total","code","resultsJson"]);',
    '  }',
    '  return sh;',
    '}',
    '',
    'function jsonOut_(obj) {',
    '  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);',
    '}',
    '',
    'function doPost(e) {',
    '  const lock = LockService.getScriptLock();',
    '  lock.waitLock(10000);',
    '  try {',
    '    const body = JSON.parse((e.postData && e.postData.contents) || "{}");',
    '    const sh = getSheet_();',
    '    if (body.action === "clear") {',
    '      if (TEACHER_KEY && body.key !== TEACHER_KEY) return jsonOut_({ ok: false, error: "Unauthorized" });',
    '      if (sh.getLastRow() > 1) sh.deleteRows(2, sh.getLastRow() - 1);',
    '      return jsonOut_({ ok: true });',
    '    }',
    '    const sub = body.submission || body;',
    '    if (!sub || !sub.id) return jsonOut_({ ok: false, error: "Missing submission" });',
    '    const lastRow = sh.getLastRow();',
    '    if (lastRow > 1) {',
    '      const ids = sh.getRange(2, 1, lastRow - 1, 1).getValues().flat();',
    '      if (ids.indexOf(sub.id) !== -1) return jsonOut_({ ok: true, id: sub.id, duplicate: true });',
    '    }',
    '    sh.appendRow([',
    '      sub.id, sub.timestamp || new Date().toISOString(), sub.studentName || "",',
    '      sub.bigClass || "", sub.bigClassNo || "", sub.smallClass || "", sub.smallClassNo || "",',
    '      sub.studentEmail || "", sub.questionId || "", sub.questionTitle || "", sub.questionSource || "teacher",',
    '      Number(sub.score || 0), Number(sub.passed || 0), Number(sub.total || 0),',
    '      sub.code || "", JSON.stringify(sub.results || [])',
    '    ]);',
    '    return jsonOut_({ ok: true, id: sub.id });',
    '  } catch (err) {',
    '    return jsonOut_({ ok: false, error: String(err) });',
    '  } finally {',
    '    lock.releaseLock();',
    '  }',
    '}',
    '',
    'function doGet(e) {',
    '  try {',
    '    if (TEACHER_KEY && (!e || !e.parameter || e.parameter.key !== TEACHER_KEY)) {',
    '      return jsonOut_({ ok: false, error: "Invalid teacher key" });',
    '    }',
    '    const sh = getSheet_();',
    '    const rows = sh.getDataRange().getValues();',
    '    if (rows.length <= 1) return jsonOut_({ ok: true, submissions: [] });',
    '    const submissions = rows.slice(1).map((r) => ({',
    '      id: String(r[0]), timestamp: String(r[1]), studentName: String(r[2]),',
    '      bigClass: String(r[3]), bigClassNo: String(r[4]), smallClass: String(r[5]), smallClassNo: String(r[6]),',
    '      studentEmail: String(r[7]), questionId: String(r[8]), questionTitle: String(r[9]),',
    '      questionSource: String(r[10] || "teacher"), score: Number(r[11] || 0),',
    '      passed: Number(r[12] || 0), total: Number(r[13] || 0),',
    '      code: String(r[14] || ""), results: r[15] ? JSON.parse(String(r[15])) : []',
    '    }));',
    '    return jsonOut_({ ok: true, submissions });',
    '  } catch (err) {',
    '    return jsonOut_({ ok: false, error: String(err) });',
    '  }',
    '}'
  ].join('\n');

  const FIREBASE_RULES_TEMPLATE = [
    "rules_version = '2';",
    'service cloud.firestore {',
    '  match /databases/{database}/documents {',
    '    // Students (@ghs.edu.hk) can create submissions; Teachers read/clear Gradebook.',
    '    // If using strict Firebase Auth for teachers, add your teacher email + password in Access Settings.',
    '    match /submissions/{subId} {',
    "      allow create: if request.resource.data.studentEmail.matches('.*@ghs\\\\.edu\\\\.hk');",
    '      allow read, delete: if request.auth == null || request.auth.token.email in [',
    "        'chkv@ghs.edu.hk', 'ngad@ghs.edu.hk', 'yamk@ghs.edu.hk',",
    "        'chbs@ghs.edu.hk', 'mab@ghs.edu.hk', 'fio@ghs.edu.hk'",
    '      ];',
    '    }',
    '    // Each student saves & loads their own AI Self-Practice questions',
    '    match /student_ai_questions/{qId} {',
    "      allow create: if request.resource.data.ownerEmail.matches('.*@ghs\\\\.edu\\\\.hk');",
    '      allow read, delete: if true;',
    '    }',
    '  }',
    '}'
  ].join('\n');

  function getGradebookSyncUrl() {
    return (state.authConfig?.gradebookSyncUrl || DEFAULT_GRADEBOOK_SYNC_URL || '').trim();
  }

  function getFirebaseConfig() {
    const projectId = (state.authConfig?.firebaseProjectId || DEFAULT_FIREBASE_CONFIG.projectId || '').trim();
    const apiKey = (state.authConfig?.firebaseApiKey || DEFAULT_FIREBASE_CONFIG.apiKey || '').trim();
    return projectId && apiKey ? { projectId, apiKey } : null;
  }

  function getActiveCloudBackend() {
    const pref = state.authConfig?.dbProvider || 'firebase';
    const fb = getFirebaseConfig();
    const gsUrl = getGradebookSyncUrl();
    if (pref === 'apps_script') {
      if (gsUrl) return { type: 'apps_script', url: gsUrl };
      if (fb) return { type: 'firebase', ...fb };
      return null;
    }
    if (fb) return { type: 'firebase', ...fb };
    if (gsUrl) return { type: 'apps_script', url: gsUrl };
    return null;
  }

  function hasCloudDatabaseConfigured() {
    return Boolean(getActiveCloudBackend());
  }

  function toFirestoreValue(val) {
    if (val === null || val === undefined) return { nullValue: null };
    if (typeof val === 'boolean') return { booleanValue: val };
    if (typeof val === 'number') {
      if (!Number.isFinite(val)) return { integerValue: '0' };
      return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
    }
    if (typeof val === 'string') return { stringValue: val };
    if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreValue) } };
    if (typeof val === 'object') return { mapValue: { fields: toFirestoreFields(val) } };
    return { stringValue: String(val) };
  }

  function toFirestoreFields(obj) {
    const out = {};
    Object.keys(obj || {}).forEach((k) => {
      if (obj[k] !== undefined) out[k] = toFirestoreValue(obj[k]);
    });
    return out;
  }

  function fromFirestoreValue(v) {
    if (!v || typeof v !== 'object') return null;
    if ('stringValue' in v) return v.stringValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return Number(v.doubleValue);
    if ('booleanValue' in v) return Boolean(v.booleanValue);
    if ('timestampValue' in v) return v.timestampValue;
    if ('nullValue' in v) return null;
    if ('arrayValue' in v) {
      return Array.isArray(v.arrayValue?.values) ? v.arrayValue.values.map(fromFirestoreValue) : [];
    }
    if ('mapValue' in v) {
      return fromFirestoreFields(v.mapValue?.fields || {});
    }
    return null;
  }

  function fromFirestoreFields(fields) {
    const obj = {};
    Object.keys(fields || {}).forEach((k) => {
      obj[k] = fromFirestoreValue(fields[k]);
    });
    return obj;
  }

  function fromFirestoreDoc(doc) {
    if (!doc) return null;
    const obj = fromFirestoreFields(doc.fields || {});
    if (!obj.id && doc.name) {
      obj.id = doc.name.split('/').pop();
    }
    return obj;
  }

  async function firebaseSignInIfConfigured(apiKey) {
    const email = (state.authConfig?.firebaseTeacherEmail || '').trim();
    const password = state.authConfig?.firebaseTeacherPassword || '';
    if (!email || !password || !apiKey) return null;
    if (
      firebaseAuthCache.idToken &&
      firebaseAuthCache.email === email &&
      Date.now() < firebaseAuthCache.expiresAt - 60000
    ) {
      return firebaseAuthCache.idToken;
    }
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, returnSecureToken: true })
      }
    );
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.idToken) {
      throw new Error(data?.error?.message || `Firebase Auth HTTP ${resp.status}`);
    }
    firebaseAuthCache = {
      email,
      idToken: data.idToken,
      expiresAt: Date.now() + Number(data.expiresIn || 3600) * 1000
    };
    return firebaseAuthCache.idToken;
  }

  async function firebaseHeaders(apiKey, withTeacherAuth = false) {
    const headers = { 'Content-Type': 'application/json' };
    if (withTeacherAuth) {
      const token = await firebaseSignInIfConfigured(apiKey);
      if (token) headers.Authorization = `Bearer ${token}`;
    }
    return headers;
  }

  function firestoreDocErrorText(respStatus, errData) {
    const msg = errData?.error?.message;
    return msg ? `Firebase HTTP ${respStatus}: ${msg}` : `Firebase HTTP ${respStatus}`;
  }

  function broadcastGradebookUpdate(attempt) {
    if (!tabSyncChannel || !attempt) return;
    try {
      tabSyncChannel.postMessage({ type: 'gradebook_added', attempt });
    } catch {}
  }

  function normalizeGradebookEntry(raw) {
    if (!raw || !raw.id) return null;
    let parsedResults = [];
    if (Array.isArray(raw.results)) parsedResults = raw.results;
    else if (typeof raw.resultsJson === 'string' && raw.resultsJson) {
      try { parsedResults = JSON.parse(raw.resultsJson); } catch {}
    }
    return {
      id: String(raw.id),
      studentName: String(raw.studentName || 'Unknown'),
      bigClass: String(raw.bigClass || raw.studentClass || '').trim(),
      bigClassNo: String(raw.bigClassNo || raw.classNo || '').trim(),
      smallClass: String(raw.smallClass || '').trim(),
      smallClassNo: String(raw.smallClassNo || '').trim(),
      studentEmail: String(raw.studentEmail || '').trim(),
      questionId: String(raw.questionId || ''),
      questionTitle: String(raw.questionTitle || 'Untitled Question'),
      questionSource: String(raw.questionSource || 'teacher'),
      score: Number(raw.score ?? 0),
      passed: Number(raw.passed ?? 0),
      total: Number(raw.total ?? 0),
      timestamp: raw.timestamp ? String(raw.timestamp) : new Date().toISOString(),
      cloudSynced: Boolean(raw.cloudSynced),
      code: String(raw.code || ''),
      results: parsedResults
    };
  }

  function mergeGradebookEntries(incomingList, markSynced = true) {
    if (!Array.isArray(incomingList) || incomingList.length === 0) return 0;
    const byId = new Map();
    state.gradebook.forEach((item) => {
      const norm = normalizeGradebookEntry(item);
      if (norm) byId.set(norm.id, norm);
    });

    let added = 0;
    incomingList.forEach((raw) => {
      const norm = normalizeGradebookEntry(raw);
      if (!norm) return;
      if (markSynced) norm.cloudSynced = true;
      if (!byId.has(norm.id)) {
        byId.set(norm.id, norm);
        added++;
      } else if (markSynced) {
        byId.get(norm.id).cloudSynced = true;
      }
    });

    if (added > 0 || markSynced) {
      state.gradebook = Array.from(byId.values()).sort(
        (a, b) => (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0)
      );
      saveState();
      updateTeacherBadges();
      if (state.role === 'teacher' && state.teacherTab === 'gradebook') {
        renderGradebookView();
      }
    }
    return added;
  }

  async function pushSubmissionToCloud(attempt) {
    const backend = getActiveCloudBackend();
    if (!backend || !attempt || navigator.onLine === false) return false;
    try {
      if (backend.type === 'firebase') {
        const docBody = {
          id: attempt.id,
          studentName: attempt.studentName || '',
          bigClass: attempt.bigClass || '',
          bigClassNo: attempt.bigClassNo || '',
          smallClass: attempt.smallClass || '',
          smallClassNo: attempt.smallClassNo || '',
          studentEmail: attempt.studentEmail || '',
          questionId: attempt.questionId || '',
          questionTitle: attempt.questionTitle || '',
          questionSource: attempt.questionSource || 'teacher',
          score: Number(attempt.score ?? 0),
          passed: Number(attempt.passed ?? 0),
          total: Number(attempt.total ?? 0),
          timestamp: attempt.timestamp || new Date().toISOString(),
          code: attempt.code || '',
          results: Array.isArray(attempt.results) ? attempt.results : []
        };
        const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(backend.projectId)}/databases/(default)/documents/submissions?documentId=${encodeURIComponent(attempt.id)}&key=${encodeURIComponent(backend.apiKey)}`;
        const resp = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: toFirestoreFields(docBody) })
        });
        if (!resp.ok && resp.status !== 409) return false;
      } else {
        const resp = await fetch(backend.url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'submit', submission: attempt })
        });
        if (!resp.ok) return false;
        const data = await resp.json().catch(() => null);
        if (data && data.ok === false) return false;
      }

      const stored = state.gradebook.find((g) => g.id === attempt.id);
      if (stored) stored.cloudSynced = true;
      attempt.cloudSynced = true;
      saveState();
      return true;
    } catch {
      return false;
    }
  }

  async function pushPendingSubmissionsToCloud() {
    if (!hasCloudDatabaseConfigured() || navigator.onLine === false) return;
    const pending = state.gradebook.filter((g) => !g.cloudSynced).slice(0, 20);
    for (const item of pending) {
      await pushSubmissionToCloud(item);
    }
  }

  async function pushStudentAiQuestionToFirebase(q) {
    const fb = getFirebaseConfig();
    if (!fb || !q || !q.id || navigator.onLine === false) return false;
    try {
      const payload = {
        ...q,
        source: 'ai_student',
        ownerEmail: (q.ownerEmail || state.session?.email || '').trim().toLowerCase(),
        createdAt: new Date().toISOString()
      };
      const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(fb.projectId)}/databases/(default)/documents/student_ai_questions?documentId=${encodeURIComponent(q.id)}&key=${encodeURIComponent(fb.apiKey)}`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: toFirestoreFields(payload) })
      });
      return resp.ok || resp.status === 409;
    } catch {
      return false;
    }
  }

  async function syncStudentAiQuestionsFromFirebase() {
    const fb = getFirebaseConfig();
    const email = (state.session?.email || '').trim().toLowerCase();
    if (!fb || !email || state.session?.role === 'teacher' || navigator.onLine === false) return;
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(fb.projectId)}/databases/(default)/documents:runQuery?key=${encodeURIComponent(fb.apiKey)}`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          structuredQuery: {
            from: [{ collectionId: 'student_ai_questions' }],
            where: {
              fieldFilter: {
                field: { fieldPath: 'ownerEmail' },
                op: 'EQUAL',
                value: { stringValue: email }
              }
            }
          }
        })
      });
      if (!resp.ok) return;
      const rows = await resp.json();
      if (!Array.isArray(rows)) return;
      const existingIds = new Set(state.questions.map((item) => item.id));
      let added = 0;
      rows.forEach((entry) => {
        if (!entry?.document) return;
        const doc = fromFirestoreDoc(entry.document);
        if (doc && doc.id && doc.title && !existingIds.has(doc.id)) {
          state.questions.push({ ...doc, source: 'ai_student', ownerEmail: email });
          existingIds.add(doc.id);
          added++;
        }
      });
      if (added > 0) {
        saveState();
        if (state.role === 'student') renderStudentProblem();
      }
    } catch {
      // Optional sync; ignore if rules restrict student_ai_questions
    }
  }

  async function deleteStudentAiQuestionFromFirebase(qid) {
    const fb = getFirebaseConfig();
    if (!fb || !qid || navigator.onLine === false) return;
    try {
      await fetch(
        `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(fb.projectId)}/databases/(default)/documents/student_ai_questions/${encodeURIComponent(qid)}?key=${encodeURIComponent(fb.apiKey)}`,
        { method: 'DELETE' }
      );
    } catch {}
  }

  function updateGradebookSyncBanner(extraMsg = '') {
    const backend = getActiveCloudBackend();
    if (!el.gbSyncDot || !el.gbSyncStatusText) return;
    if (!backend) {
      el.gbSyncDot.className = 'w-2 h-2 rounded-full bg-amber-400 shrink-0';
      el.gbSyncStatusText.textContent =
        'Local Browser Only — connect Firebase Firestore in Access Settings to save all student submissions in a cloud database, or use Import (.json).';
      if (el.btnSyncGradebook) el.btnSyncGradebook.textContent = 'Sync Submissions';
      return;
    }
    const dbName = backend.type === 'firebase' ? `Firebase (${backend.projectId})` : 'Google Sheets';
    el.gbSyncDot.className = 'w-2 h-2 rounded-full bg-emerald-400 shrink-0';
    el.gbSyncStatusText.textContent =
      extraMsg ||
      (lastGbSyncAt
        ? `${dbName} Connected · Last synced ${new Date(lastGbSyncAt).toLocaleTimeString('en-HK')}`
        : `${dbName} Connected · Auto-syncs when opening Gradebook`);
  }

  async function syncGradebookFromCloud(quiet = true) {
    const backend = getActiveCloudBackend();
    updateGradebookSyncBanner();
    if (!backend) {
      if (!quiet) {
        openTeacherAuthModal(true);
        showToast('Configure your Firebase Project ID & Web API Key in Access Settings first.', 'info');
      }
      return;
    }
    if (isSyncingGradebook) return;
    isSyncingGradebook = true;
    if (el.btnSyncGradebook) el.btnSyncGradebook.disabled = true;

    try {
      let list = [];
      if (backend.type === 'firebase') {
        const headers = await firebaseHeaders(backend.apiKey, true);
        let pageToken = '';
        for (let page = 0; page < 10; page++) {
          const qs = `pageSize=300${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}&key=${encodeURIComponent(backend.apiKey)}`;
          const resp = await fetch(
            `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(backend.projectId)}/databases/(default)/documents/submissions?${qs}`,
            { headers, cache: 'no-store' }
          );
          if (!resp.ok) {
            const errData = await resp.json().catch(() => ({}));
            throw new Error(firestoreDocErrorText(resp.status, errData));
          }
          const data = await resp.json();
          if (Array.isArray(data.documents)) {
            data.documents.forEach((doc) => {
              const obj = fromFirestoreDoc(doc);
              if (obj) list.push(obj);
            });
          }
          if (!data.nextPageToken) break;
          pageToken = data.nextPageToken;
        }
      } else {
        const key = (state.authConfig?.gradebookTeacherKey || '').trim();
        const sep = backend.url.includes('?') ? '&' : '?';
        const reqUrl = `${backend.url}${sep}action=list${key ? `&key=${encodeURIComponent(key)}` : ''}&t=${Date.now()}`;
        const resp = await fetch(reqUrl, { cache: 'no-store' });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        if (data && data.ok === false) {
          throw new Error(data.error || 'Cloud Gradebook rejected request');
        }
        list = Array.isArray(data) ? data : data?.submissions || data?.gradebook || [];
      }

      const added = mergeGradebookEntries(list, true);
      lastGbSyncAt = Date.now();
      const dbName = backend.type === 'firebase' ? `Firebase (${backend.projectId})` : 'Google Sheets';
      updateGradebookSyncBanner(
        `${dbName} Connected · Last synced ${new Date(lastGbSyncAt).toLocaleTimeString('en-HK')}`
      );
      if (!quiet) {
        showToast(
          added > 0
            ? `Synced ${added} new student submission(s) from database!`
            : 'Gradebook is already up to date.',
          'success'
        );
      } else if (added > 0) {
        showToast(`Received ${added} new student submission(s).`, 'info');
      }
    } catch (err) {
      console.error('Gradebook cloud sync failed:', err);
      updateGradebookSyncBanner(`Cloud sync error: ${err.message}`);
      if (!quiet) showToast(`Gradebook sync failed: ${err.message}`, 'error');
    } finally {
      isSyncingGradebook = false;
      if (el.btnSyncGradebook) el.btnSyncGradebook.disabled = false;
    }
  }

  function importSubmissionsFromFile(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const list = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.gradebook)
            ? parsed.gradebook
            : Array.isArray(parsed?.submissions)
              ? parsed.submissions
              : null;
        if (!list) {
          throw new Error('Expected a JSON file containing "gradebook" or "submissions" array.');
        }
        const added = mergeGradebookEntries(list, false);
        showToast(
          added > 0
            ? `Imported ${added} new student submission(s) into Gradebook.`
            : 'All submissions in this file are already in Gradebook.',
          added > 0 ? 'success' : 'info'
        );
      } catch (err) {
        showToast(`Import failed: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file);
  }

  function populateClassFilterOptions(selectEl, values, allLabel, prevValue) {
    if (!selectEl) return 'ALL';
    selectEl.innerHTML = `<option value="ALL">${allLabel}</option>`;
    values.forEach((cls) => {
      const opt = document.createElement('option');
      opt.value = cls;
      opt.textContent = cls;
      if (cls.toLowerCase() === String(prevValue || '').toLowerCase()) {
        opt.selected = true;
      }
      selectEl.appendChild(opt);
    });
    return selectEl.value || 'ALL';
  }

  function sortGradebookRows(rows) {
    const { key, dir } = gbSortState;
    const factor = dir === 'asc' ? 1 : -1;
    const compareText = (a, b) =>
      String(a || '').localeCompare(String(b || ''), undefined, {
        numeric: true,
        sensitivity: 'base'
      });

    return rows.slice().sort((a, b) => {
      let cmp = 0;
      if (key === 'timestamp') {
        cmp = (Date.parse(a.timestamp) || 0) - (Date.parse(b.timestamp) || 0);
      } else if (key === 'score') {
        cmp = Number(a.score ?? 0) - Number(b.score ?? 0);
        if (cmp === 0) cmp = Number(a.passed ?? 0) - Number(b.passed ?? 0);
      } else if (key === 'bigClassNo') {
        cmp = compareText(a.bigClassNo || a.classNo, b.bigClassNo || b.classNo);
      } else if (key === 'bigClass') {
        cmp = compareText(a.bigClass || a.studentClass, b.bigClass || b.studentClass);
      } else {
        cmp = compareText(a[key], b[key]);
      }
      if (cmp !== 0) return cmp * factor;
      return (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0);
    });
  }

  function updateGradebookSortHeaders() {
    if (!el.gradebookTableHead) return;
    el.gradebookTableHead.querySelectorAll('[data-gb-sort]').forEach((btn) => {
      const colKey = btn.dataset.gbSort;
      const isActive = colKey === gbSortState.key;
      const icon = btn.querySelector('.gb-sort-icon');
      btn.classList.toggle('text-sky-400', isActive);
      if (icon) {
        icon.textContent = isActive ? (gbSortState.dir === 'asc' ? '▲' : '▼') : '⇅';
        icon.classList.toggle('opacity-50', !isActive);
      }
    });
  }

  function getFilteredGradebook() {
    const all = state.gradebook;
    const bigFilter = (el.gbFilterBigClass?.value || 'ALL').trim();
    const smallFilter = (el.gbFilterSmallClass?.value || 'ALL').trim();
    const questionFilter = el.gbFilterQuestion?.value || 'ALL';
    const scoreFilter = el.gbFilterScore?.value || 'ALL';
    const studentFilter = (el.gbFilterStudent?.value || '').trim().toLowerCase();

    const filtered = all.filter((item) => {
      const itemBig = (item.bigClass || item.studentClass || '').trim();
      const itemSmall = (item.smallClass || '').trim();
      const matchesBig =
        bigFilter === 'ALL' || itemBig.toLowerCase() === bigFilter.toLowerCase();
      const matchesSmall =
        smallFilter === 'ALL' || itemSmall.toLowerCase() === smallFilter.toLowerCase();
      const matchesQuestion = questionFilter === 'ALL' || item.questionId === questionFilter;

      let matchesScore = true;
      if (scoreFilter === 'FULL') matchesScore = item.score === 100;
      else if (scoreFilter === 'PASS') matchesScore = item.score >= 50;
      else if (scoreFilter === 'FAIL') matchesScore = item.score < 50;

      const matchesStudent =
        !studentFilter ||
        item.studentName.toLowerCase().includes(studentFilter) ||
        itemBig.toLowerCase().includes(studentFilter) ||
        (item.bigClassNo || item.classNo || '').toLowerCase().includes(studentFilter) ||
        itemSmall.toLowerCase().includes(studentFilter) ||
        (item.smallClassNo || '').toLowerCase().includes(studentFilter) ||
        (item.studentEmail || '').toLowerCase().includes(studentFilter) ||
        (item.questionTitle || '').toLowerCase().includes(studentFilter);

      return matchesBig && matchesSmall && matchesQuestion && matchesScore && matchesStudent;
    });
    return sortGradebookRows(filtered);
  }

  function renderGradebookView() {
    const all = state.gradebook;
    updateGradebookSyncBanner();
    updateGradebookSortHeaders();

    // Populate Big Class & Small Class dropdowns dynamically from submissions
    const prevBig = el.gbFilterBigClass?.value || 'ALL';
    const prevSmall = el.gbFilterSmallClass?.value || 'ALL';

    const bigClasses = Array.from(
      new Set(
        all
          .map((g) => (g.bigClass || g.studentClass || '').trim().toUpperCase())
          .filter(Boolean)
      )
    ).sort();
    const activeBig = populateClassFilterOptions(
      el.gbFilterBigClass,
      bigClasses,
      'All Big Classes',
      prevBig
    );

    const smallSource =
      activeBig === 'ALL'
        ? all
        : all.filter((g) => (g.bigClass || g.studentClass || '').trim().toUpperCase() === activeBig);
    const smallClasses = Array.from(
      new Set(smallSource.map((g) => (g.smallClass || '').trim().toUpperCase()).filter(Boolean))
    ).sort();
    populateClassFilterOptions(
      el.gbFilterSmallClass,
      smallClasses,
      'All Small Classes',
      prevSmall
    );

    // Populate Question filter dropdown from state.questions + historical submissions
    const prevQFilter = el.gbFilterQuestion.value || 'ALL';
    el.gbFilterQuestion.innerHTML = '<option value="ALL">All Questions</option>';
    const seenQIds = new Set();
    state.questions.forEach((q) => {
      if (seenQIds.has(q.id)) return;
      seenQIds.add(q.id);
      const opt = document.createElement('option');
      opt.value = q.id;
      opt.textContent = q.title;
      if (q.id === prevQFilter) opt.selected = true;
      el.gbFilterQuestion.appendChild(opt);
    });
    all.forEach((g) => {
      if (!g.questionId || seenQIds.has(g.questionId)) return;
      seenQIds.add(g.questionId);
      const opt = document.createElement('option');
      opt.value = g.questionId;
      opt.textContent = `${g.questionTitle || g.questionId} (Archived)`;
      if (g.questionId === prevQFilter) opt.selected = true;
      el.gbFilterQuestion.appendChild(opt);
    });

    const filtered = getFilteredGradebook();
    const hasActiveFilter =
      (el.gbFilterBigClass?.value || 'ALL') !== 'ALL' ||
      (el.gbFilterSmallClass?.value || 'ALL') !== 'ALL' ||
      (el.gbFilterQuestion?.value || 'ALL') !== 'ALL' ||
      (el.gbFilterScore?.value || 'ALL') !== 'ALL' ||
      Boolean((el.gbFilterStudent?.value || '').trim());

    el.btnGbResetFilters?.classList.toggle('hidden', !hasActiveFilter);

    // Compute KPIs over the current filtered class/question view
    const totalAttempts = filtered.length;
    const avgScore =
      totalAttempts > 0
        ? Math.round(filtered.reduce((sum, a) => sum + a.score, 0) / totalAttempts)
        : 0;
    const fullMarksCount = filtered.filter((a) => a.score === 100).length;
    const uniqueStudents = new Set(
      filtered.map((a) =>
        (a.studentEmail || `${a.studentName}|${a.bigClass || a.studentClass || ''}|${a.bigClassNo || a.classNo || ''}`).trim().toLowerCase()
      )
    ).size;

    el.gradebookKpis.innerHTML = `
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
        <div class="text-xs text-slate-400">${hasActiveFilter ? `Filtered Attempts (${all.length} total)` : 'Total Attempts'}</div>
        <div class="text-2xl font-bold text-white mt-1">${totalAttempts}</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
        <div class="text-xs text-slate-400">Average Score</div>
        <div class="text-2xl font-bold text-sky-400 mt-1">${avgScore}%</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
        <div class="text-xs text-slate-400">100% Pass Submissions</div>
        <div class="text-2xl font-bold text-emerald-400 mt-1">${fullMarksCount}</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5">
        <div class="text-xs text-slate-400">Unique Students</div>
        <div class="text-2xl font-bold text-violet-400 mt-1">${uniqueStudents}</div>
      </div>
    `;

    if (filtered.length === 0) {
      el.gradebookTableBody.innerHTML = `
        <tr>
          <td colspan="10" class="py-10 text-center text-slate-500 text-xs sm:text-sm">
            ${all.length === 0 ? 'No student submissions recorded yet. Have a student click "Submit & Grade" in Student Mode, or Sync Submissions.' : 'No submissions match your current filters.'}
          </td>
        </tr>`;
      return;
    }

    el.gradebookTableBody.innerHTML = filtered
      .map((entry) => {
        const scoreBadge =
          entry.score === 100
            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
            : entry.score >= 50
              ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
              : 'bg-rose-500/15 text-rose-300 border-rose-500/30';

        return `
          <tr class="hover:bg-slate-800/40 transition">
            <td class="py-3 px-4 font-medium text-white">${escapeHtml(entry.studentName)}</td>
            <td class="py-3 px-4 text-slate-300 font-mono text-xs">${escapeHtml(entry.bigClass || entry.studentClass || '-')}</td>
            <td class="py-3 px-4 text-slate-300 font-mono text-xs">${escapeHtml(entry.bigClassNo || entry.classNo || '-')}</td>
            <td class="py-3 px-4 text-slate-300 font-mono text-xs">${escapeHtml(entry.smallClass || '-')}</td>
            <td class="py-3 px-4 text-slate-300 font-mono text-xs">${escapeHtml(entry.smallClassNo || '-')}</td>
            <td class="py-3 px-4 text-slate-400 text-xs">${escapeHtml(entry.studentEmail || '-')}</td>
            <td class="py-3 px-4 text-slate-200 max-w-xs truncate">${escapeHtml(entry.questionTitle)}</td>
            <td class="py-3 px-4">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${scoreBadge}">
                ${entry.score}% (${entry.passed}/${entry.total})
              </span>
            </td>
            <td class="py-3 px-4 text-slate-400 text-xs whitespace-nowrap">${escapeHtml(formatTimestamp(entry.timestamp))}</td>
            <td class="py-3 px-4 text-right">
              <button type="button" data-inspect-id="${escapeHtml(entry.id)}"
                      class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-medium border border-slate-700 transition">
                Inspect Code
              </button>
            </td>
          </tr>`;
      })
      .join('');

    el.gradebookTableBody.querySelectorAll('[data-inspect-id]').forEach((btn) => {
      btn.addEventListener('click', () => openInspectModal(btn.dataset.inspectId));
    });
  }

  function openInspectModal(submissionId) {
    const entry = state.gradebook.find((g) => g.id === submissionId);
    if (!entry) return;

    const classStr = formatStudentClassLabel(entry);
    const emailStr = entry.studentEmail ? ` · ${entry.studentEmail}` : '';
    el.inspectTitle.textContent = `${entry.studentName} (${classStr}) — ${entry.questionTitle}`;
    el.inspectMeta.textContent = `Score: ${entry.score}% (${entry.passed}/${entry.total} passed)${emailStr} · ${formatTimestamp(entry.timestamp)}`;
    el.inspectCodePre.textContent = entry.code || '# No code recorded';

    el.inspectCasesList.innerHTML = (entry.results || [])
      .map(
        (r) => `
      <div class="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs">
        <span class="text-slate-300">
          Test Case #${r.index} ${r.is_hidden ? '(Hidden)' : '(Visible)'}
        </span>
        <div class="flex items-center gap-2">
          <span class="text-slate-500 font-mono">${r.elapsed_ms ?? '-'} ms</span>
          <span class="px-2 py-0.5 rounded text-[11px] font-semibold ${
            r.passed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
          }">
            ${r.passed ? 'PASS' : r.error_type || 'FAIL'}
          </span>
        </div>
      </div>`
      )
      .join('');

    el.modalInspectCode.classList.remove('hidden');
  }

  function exportGradebookCsv() {
    const listToExport = getFilteredGradebook();
    if (listToExport.length === 0) {
      showToast('No matching gradebook records to export.', 'warning');
      return;
    }
    const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const header = ['Student Name', 'Big Class', 'Big Class No', 'Small Class', 'Small Class No', 'School Email', 'Question', 'Score (%)', 'Passed', 'Total', 'Timestamp'];
    const rows = listToExport.map((g) =>
      [
        csvCell(g.studentName),
        csvCell(g.bigClass || g.studentClass || ''),
        csvCell(g.bigClassNo || g.classNo || ''),
        csvCell(g.smallClass || ''),
        csvCell(g.smallClassNo || ''),
        csvCell(g.studentEmail || ''),
        csvCell(g.questionTitle),
        csvCell(g.score),
        csvCell(g.passed),
        csvCell(g.total),
        csvCell(g.timestamp)
      ].join(',')
    );
    const csvContent = [header.join(','), ...rows].join('\n');
    downloadFile(csvContent, `hkdse-ict-gradebook-${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv');
    showToast(`Exported ${listToExport.length} gradebook record(s) as CSV.`, 'success');
  }

  // --------------------------------------------------------------------------
  // 11B. MODEL SOLUTION MODAL (STUDENT & TEACHER MODES)
  // --------------------------------------------------------------------------
  let activeSolutionQuestion = null;

  function openSolutionModal(questionObj, sourceMode = 'student') {
    if (!questionObj) return;
    activeSolutionQuestion = questionObj;

    el.solutionModalTitle.textContent = `Model Solution — ${questionObj.title}`;
    el.solutionModalTopic.textContent = questionObj.topic || 'Core D';
    el.solutionModalTopic.className = `px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getTopicBadgeClass(questionObj.topic)}`;

    const hasSolution = Boolean(questionObj.solution_code && questionObj.solution_code.trim());
    el.solutionCodePre.textContent = hasSolution
      ? questionObj.solution_code
      : '# No model solution has been added for this question yet.\n# Teachers can add one under Teacher Mode -> Model Solution.';

    el.solutionVerifyBox.classList.add('hidden');
    el.solutionVerifyBox.innerHTML = '';

    el.btnVerifySolution.disabled = !hasSolution;
    el.btnCopySolution.disabled = !hasSolution;

    if (sourceMode === 'student' && hasSolution) {
      el.btnLoadSolution.classList.remove('hidden');
    } else {
      el.btnLoadSolution.classList.add('hidden');
    }

    el.modalSolution.classList.remove('hidden');
  }

  async function copySolutionInModal() {
    if (!activeSolutionQuestion?.solution_code) return;
    try {
      await navigator.clipboard.writeText(activeSolutionQuestion.solution_code);
      showToast('Model solution copied to clipboard.', 'success');
    } catch {
      showToast('Could not copy automatically; please select and copy the code.', 'warning');
    }
  }

  async function loadSolutionIntoEditor() {
    if (!activeSolutionQuestion?.solution_code) return;
    const currentCode = getEditorCode();
    const starterCode = activeSolutionQuestion.starter_code || '';
    if (currentCode.trim() && currentCode !== starterCode && currentCode !== activeSolutionQuestion.solution_code) {
      const ok = await showConfirm(
        'Load Model Solution',
        'Replace your current code in the editor with the model solution?',
        'Load Solution'
      );
      if (!ok) return;
    }
    setEditorCode(activeSolutionQuestion.solution_code);
    state.drafts[activeSolutionQuestion.id] = activeSolutionQuestion.solution_code;
    saveState();
    el.modalSolution.classList.add('hidden');
    showToast('Model solution loaded into editor.', 'info');
  }

  async function verifySolutionInModal() {
    if (!activeSolutionQuestion?.solution_code) return;
    if (!pyodideReady) {
      showToast('Python 3 runtime is still loading. Please wait a moment.', 'warning');
      return;
    }
    const cases = activeSolutionQuestion.test_cases || [];
    if (cases.length === 0) {
      showToast('No test cases found for this question.', 'warning');
      return;
    }

    el.btnVerifySolution.disabled = true;
    el.solutionVerifyBox.classList.remove('hidden');
    el.solutionVerifyBox.className = 'rounded-lg border border-sky-500/30 bg-sky-950/30 p-3 text-xs text-sky-200';
    el.solutionVerifyBox.textContent = `Running model solution against ${cases.length} test case(s)...`;

    let passed = 0;
    const details = [];
    try {
      for (let i = 0; i < cases.length; i++) {
        const tc = cases[i];
        const res = await executePythonCode(activeSolutionQuestion.solution_code, tc.input || '', 3.0);
        const ok = res.ok && normalizeOutput(res.stdout) === normalizeOutput(tc.expected_output);
        if (ok) passed++;
        details.push(
          `<div class="flex items-center justify-between py-0.5">
             <span>Case #${i + 1} ${tc.is_hidden ? '(Hidden)' : '(Visible)'}</span>
             <span class="font-semibold ${ok ? 'text-emerald-300' : 'text-rose-300'}">${ok ? 'PASS' : res.error_type || 'FAIL'} (${res.elapsed_ms} ms)</span>
           </div>`
        );
      }

      const allPass = passed === cases.length;
      el.solutionVerifyBox.className = allPass
        ? 'rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-3 text-xs text-emerald-200 space-y-1'
        : 'rounded-lg border border-rose-500/30 bg-rose-950/30 p-3 text-xs text-rose-200 space-y-1';
      el.solutionVerifyBox.innerHTML =
        `<div class="font-bold mb-1">Verification Result: ${passed} / ${cases.length} Test Cases Passed</div>` +
        details.join('');
    } catch (err) {
      el.solutionVerifyBox.className = 'rounded-lg border border-rose-500/30 bg-rose-950/30 p-3 text-xs text-rose-200';
      el.solutionVerifyBox.textContent = `Verification error: ${err.message}`;
    } finally {
      el.btnVerifySolution.disabled = false;
    }
  }

  // --------------------------------------------------------------------------
  // 12. AUTHENTICATION (@ghs.edu.hk & TEACHER PASSCODE), THEME, ROLE & PACK SYNC
  // --------------------------------------------------------------------------
  let verifiedGoogleStudent = null;

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(text);
      const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    // Lightweight fallback only if crypto.subtle is unavailable on non-HTTPS origin
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return ('00000000' + (h >>> 0).toString(16)).slice(-8);
  }

  function isValidSchoolEmail(email) {
    return SCHOOL_EMAIL_REGEX.test(String(email || '').trim());
  }

  function decodeJwtPayload(token) {
    const parts = String(token || '').split('.');
    if (parts.length < 2) throw new Error('Invalid Google ID token.');
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonStr = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonStr);
  }

  function initGoogleSignInButton() {
    const clientId = (state.authConfig?.googleClientId || DEFAULT_GOOGLE_CLIENT_ID || '').trim();
    if (!clientId || !el.googleSigninWrapper) {
      el.googleSigninWrapper?.classList.add('hidden');
      return;
    }
    el.googleSigninWrapper.classList.remove('hidden');

    const tryInit = () => {
      if (typeof google === 'undefined' || !google.accounts?.id) return false;
      google.accounts.id.initialize({
        client_id: clientId,
        hd: 'ghs.edu.hk',
        callback: (response) => {
          try {
            const payload = decodeJwtPayload(response.credential);
            const email = String(payload.email || '').trim().toLowerCase();
            if (!payload.email_verified || !isValidSchoolEmail(email)) {
              el.loginStudentError.textContent = 'Only verified @ghs.edu.hk school Google accounts are allowed.';
              el.loginStudentError.classList.remove('hidden');
              return;
            }
            verifiedGoogleStudent = { email, name: payload.name || '' };
            el.loginStudentEmail.value = email;
            el.loginStudentEmail.readOnly = true;
            if (!el.loginStudentName.value.trim() && payload.name) {
              el.loginStudentName.value = payload.name;
            }
            el.googleVerifiedBadge.textContent = `Verified Google Account: ${email}`;
            el.googleVerifiedBadge.classList.remove('hidden');
            el.loginStudentError.classList.add('hidden');
          } catch (err) {
            el.loginStudentError.textContent = 'Google Sign-In verification failed.';
            el.loginStudentError.classList.remove('hidden');
          }
        }
      });
      el.googleSigninBtnHost.innerHTML = '';
      google.accounts.id.renderButton(el.googleSigninBtnHost, {
        theme: state.theme === 'light' ? 'outline' : 'filled_black',
        size: 'large',
        text: 'signin_with',
        width: 320
      });
      return true;
    };

    if (!tryInit()) {
      let attempts = 0;
      const timer = setInterval(() => {
        attempts++;
        if (tryInit() || attempts > 20) clearInterval(timer);
      }, 300);
    }
  }

  function switchLoginTab(tab) {
    el.loginStudentError.classList.add('hidden');
    el.loginTeacherError.classList.add('hidden');
    if (tab === 'teacher') {
      el.tabLoginTeacher.className = 'py-2 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 text-white transition';
      el.tabLoginStudent.className = 'py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition';
      el.formLoginTeacher.classList.remove('hidden');
      el.formLoginStudent.classList.add('hidden');
    } else {
      el.tabLoginStudent.className = 'py-2 rounded-lg text-xs sm:text-sm font-semibold bg-sky-600 text-white transition';
      el.tabLoginTeacher.className = 'py-2 rounded-lg text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition';
      el.formLoginStudent.classList.remove('hidden');
      el.formLoginTeacher.classList.add('hidden');
    }
  }

  function applySessionUI() {
    if (!state.session) {
      el.authGateScreen.classList.remove('hidden');
      el.appShell.classList.add('hidden');
      // Pre-fill last student convenience fields
      el.loginStudentName.value = state.lastStudent?.name || '';
      el.loginStudentBigClass.value = state.lastStudent?.bigClass || '';
      el.loginStudentBigClassNo.value = state.lastStudent?.bigClassNo || '';
      el.loginStudentSmallClass.value = state.lastStudent?.smallClass || '';
      el.loginStudentSmallClassNo.value = state.lastStudent?.smallClassNo || '';
      initGoogleSignInButton();
      return;
    }

    el.authGateScreen.classList.add('hidden');
    el.appShell.classList.remove('hidden');

    if (state.session.role === 'teacher') {
      el.roleSwitcher.classList.remove('hidden');
      el.teacherDataControls.classList.remove('hidden');
      el.btnStudentProfile.classList.add('hidden');
      switchRole(state.role || 'teacher');
    } else {
      // Strictly lock students to Student Mode only and sync published teacher pack
      el.roleSwitcher.classList.add('hidden');
      el.teacherDataControls.classList.add('hidden');
      el.btnStudentProfile.classList.remove('hidden');
      el.studentProfileLabel.textContent = `${state.session.name} · ${formatStudentClassLabel(state.session)}`;
      el.btnStudentProfile.title = `${state.session.email} — Click to edit Name, Big/Small Class & Class No.`;
      switchRole('student');
      loadTeacherPackFromServer(true);
      syncStudentAiQuestionsFromFirebase();
    }
    switchStudentSection(state.studentSection || 'teacher');
  }

  function signOutSession() {
    state.session = null;
    verifiedGoogleStudent = null;
    firebaseAuthCache = { email: '', idToken: '', expiresAt: 0 };
    if (state.authConfig?.firebaseTeacherAutoCaptured) {
      state.authConfig.firebaseTeacherEmail = '';
      state.authConfig.firebaseTeacherPassword = '';
      state.authConfig.firebaseTeacherAutoCaptured = false;
    }
    el.loginStudentEmail.readOnly = false;
    el.googleVerifiedBadge.classList.add('hidden');
    saveState();
    applySessionUI();
    showToast('Signed out.', 'info');
  }

  function mergeTeacherPackQuestions(packQuestions) {
    if (!Array.isArray(packQuestions)) return 0;

    const normalizedTeacherList = packQuestions
      .filter((raw) => raw && raw.id && raw.title)
      .map((raw) => ({
        ...raw,
        source: raw.source === 'ai_teacher' ? 'ai_teacher' : 'teacher',
        status: raw.status || 'Published'
      }));

    if (state.session?.role === 'teacher') {
      // For teachers manually importing a pack, merge/upsert without wiping unpublished drafts
      let changed = 0;
      normalizedTeacherList.forEach((norm) => {
        const idx = state.questions.findIndex((q) => q.id === norm.id);
        if (idx === -1) {
          state.questions.push(norm);
          changed++;
        } else {
          state.questions[idx] = norm;
          changed++;
        }
      });
      if (changed > 0) {
        saveState();
        renderTeacherWorkspace();
        updateTeacherBadges();
      }
      return changed;
    }

    // For students, keep teacher-posted questions (both Teacher's Qs and Teacher's AI Practice) strictly in sync
    // while preserving each student's personal AI Self-Practice (ai_student) untouched
    const aiStudentQs = state.questions.filter((q) => q.source === 'ai_student');
    const prevTeacherQs = state.questions.filter((q) => q.source !== 'ai_student');
    const prevTeacherJson = JSON.stringify(prevTeacherQs);
    const nextTeacherJson = JSON.stringify(normalizedTeacherList);

    if (prevTeacherJson !== nextTeacherJson) {
      // Flush active editor draft before updating question state so typing is never lost
      const prevActiveId = getActiveQuestionIdForView();
      const isViewingTeacherSynced =
        state.studentSection !== 'ai' || state.aiSubSection === 'teacher';
      if (state.role === 'student' && isViewingTeacherSynced && prevActiveId && monacoReady) {
        state.drafts[prevActiveId] = getEditorCode();
      }

      const prevActiveQ = prevTeacherQs.find((q) => q.id === prevActiveId);
      const nextActiveQ = normalizedTeacherList.find((q) => q.id === prevActiveId);
      const activeQuestionUnchanged =
        !isViewingTeacherSynced ||
        (Boolean(prevActiveQ && nextActiveQ) &&
          JSON.stringify(prevActiveQ) === JSON.stringify(nextActiveQ));

      state.questions = [...normalizedTeacherList, ...aiStudentQs];
      const mainTeacherQs = normalizedTeacherList.filter((q) => q.source !== 'ai_teacher');
      const aiTeacherQs = normalizedTeacherList.filter((q) => q.source === 'ai_teacher');
      if (!mainTeacherQs.some((q) => q.id === state.activeQuestionId)) {
        state.activeQuestionId = mainTeacherQs[0]?.id || null;
      }
      if (!aiTeacherQs.some((q) => q.id === state.activeAiTeacherQuestionId)) {
        state.activeAiTeacherQuestionId = aiTeacherQs[0]?.id || null;
      }
      saveState();
      if (state.role === 'student') {
        if (activeQuestionUnchanged) {
          renderStudentQuestionSelect();
        } else {
          renderStudentProblem();
        }
      }
      updateTeacherBadges();
      return normalizedTeacherList.length;
    }
    return 0;
  }

  async function loadTeacherPackFromServer(quiet = true) {
    if (!window.location.protocol.startsWith('http')) return;
    // Never overwrite a teacher's local Question Manager edits automatically on startup
    if (quiet && state.session?.role === 'teacher') return;
    if (isSyncingTeacherPack) {
      pendingPackSync = true;
      return;
    }

    isSyncingTeacherPack = true;
    lastPackSyncAt = Date.now();

    const isLocalHost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const repo = (state.authConfig?.githubRepo || DEFAULT_GITHUB_REPO).trim();
    const cacheBust = Date.now();
    // ./teacher-questions.json respects ?t= cache-busting cleanly after Pages deploy (~30s),
    // while raw.githubusercontent.com can cache up to 300s (max-age=300). Fetch both and pick newest exportedAt.
    const urls = isLocalHost
      ? [`./teacher-questions.json?t=${cacheBust}`]
      : [
          `./teacher-questions.json?t=${cacheBust}`,
          `https://raw.githubusercontent.com/${repo}/main/teacher-questions.json?t=${cacheBust}`
        ];

    try {
      const settled = await Promise.allSettled(
        urls.map(async (url, idx) => {
          const resp = await fetch(url, { cache: 'no-store' });
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const parsed = await resp.json();
          const list = Array.isArray(parsed) ? parsed : parsed?.questions;
          if (!Array.isArray(list)) throw new Error('Invalid question pack');
          const ts = parsed?.exportedAt ? Date.parse(parsed.exportedAt) || 0 : 0;
          const gbUrl = typeof parsed?.gradebookSyncUrl === 'string' ? parsed.gradebookSyncUrl.trim() : '';
          const fbCfg =
            parsed?.firebaseConfig && typeof parsed.firebaseConfig === 'object'
              ? {
                  projectId: String(parsed.firebaseConfig.projectId || '').trim(),
                  apiKey: String(parsed.firebaseConfig.apiKey || '').trim()
                }
              : null;
          const dbPref = typeof parsed?.gradebookProvider === 'string' ? parsed.gradebookProvider : '';
          return { list, ts, idx, gbUrl, fbCfg, dbPref };
        })
      );

      const candidates = settled
        .filter((r) => r.status === 'fulfilled')
        .map((r) => r.value)
        .sort((a, b) => (b.ts !== a.ts ? b.ts - a.ts : a.idx - b.idx));

      if (candidates.length === 0) {
        if (!quiet) {
          showToast('Could not fetch teacher-questions.json (offline or not found).', 'warning');
        }
        return;
      }

      const best = candidates[0];
      let cloudConfigUpdated = false;
      if (state.session?.role !== 'teacher') {
        if (
          best.fbCfg &&
          best.fbCfg.projectId &&
          best.fbCfg.apiKey &&
          (state.authConfig.firebaseProjectId !== best.fbCfg.projectId ||
            state.authConfig.firebaseApiKey !== best.fbCfg.apiKey)
        ) {
          state.authConfig.firebaseProjectId = best.fbCfg.projectId;
          state.authConfig.firebaseApiKey = best.fbCfg.apiKey;
          cloudConfigUpdated = true;
        }
        if (best.gbUrl && state.authConfig.gradebookSyncUrl !== best.gbUrl) {
          state.authConfig.gradebookSyncUrl = best.gbUrl;
          cloudConfigUpdated = true;
        }
        if (best.dbPref && state.authConfig.dbProvider !== best.dbPref) {
          state.authConfig.dbProvider = best.dbPref;
          cloudConfigUpdated = true;
        }
        if (cloudConfigUpdated) {
          saveState();
          pushPendingSubmissionsToCloud();
          syncStudentAiQuestionsFromFirebase();
        }
      }
      const count = mergeTeacherPackQuestions(best.list);
      const timeLabel = new Date().toLocaleTimeString('en-HK', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      if (el.teacherPackSyncStatus) {
        el.teacherPackSyncStatus.textContent = `Auto-synced ${timeLabel}`;
      }
      if (el.aiTeacherSyncStatus) {
        el.aiTeacherSyncStatus.textContent = `Auto-synced ${timeLabel}`;
      }

      if (!quiet) {
        showToast(
          count > 0
            ? `Synced ${count} teacher question(s).`
            : 'Teacher questions are already up to date.',
          'success'
        );
      } else if (hasCompletedInitialPackSync && count > 0 && state.session?.role === 'student') {
        showToast(`Synced ${count} updated question(s) from your teacher!`, 'info');
      }
      hasCompletedInitialPackSync = true;
    } finally {
      isSyncingTeacherPack = false;
      if (pendingPackSync) {
        pendingPackSync = false;
        loadTeacherPackFromServer(true);
      }
    }
  }

  function scheduleStudentPackSync(respectCooldown = true) {
    if (!window.location.protocol.startsWith('http')) return;
    if (state.session?.role === 'teacher') return;
    if (document.visibilityState === 'hidden' || navigator.onLine === false) return;
    if (isExecutingPython || isSyncingTeacherPack) return;
    if (respectCooldown && Date.now() - lastPackSyncAt < 4000) return;
    loadTeacherPackFromServer(true);
  }

  function startStudentAutoSyncLoop() {
    if (!studentAutoSyncTimer) {
      studentAutoSyncTimer = setInterval(() => {
        if (document.visibilityState === 'hidden' || navigator.onLine === false) return;
        if (state.session?.role === 'teacher') {
          if (state.role === 'teacher' && state.teacherTab === 'gradebook' && hasCloudDatabaseConfigured()) {
            syncGradebookFromCloud(true);
          }
          return;
        }
        if (isExecutingPython) return;
        loadTeacherPackFromServer(true);
      }, 10000);

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          if (state.session?.role === 'teacher' && state.teacherTab === 'gradebook' && hasCloudDatabaseConfigured()) {
            syncGradebookFromCloud(true);
          } else {
            scheduleStudentPackSync(true);
          }
        }
      });
      window.addEventListener('focus', () => {
        if (state.session?.role === 'teacher' && state.teacherTab === 'gradebook' && hasCloudDatabaseConfigured()) {
          syncGradebookFromCloud(true);
        } else {
          scheduleStudentPackSync(true);
        }
      });
      window.addEventListener('online', () => {
        pushPendingSubmissionsToCloud();
        scheduleStudentPackSync(false);
      });
    }

    if (tabSyncChannel && !teacherGbSyncTimer) {
      teacherGbSyncTimer = true;
      tabSyncChannel.onmessage = (ev) => {
        if (ev.data?.type === 'gradebook_added' && ev.data.attempt) {
          mergeGradebookEntries([ev.data.attempt], false);
        }
      };
      window.addEventListener('storage', (ev) => {
        if (ev.key === STORAGE_KEY && ev.newValue) {
          try {
            const parsed = JSON.parse(ev.newValue);
            if (Array.isArray(parsed?.gradebook) && parsed.gradebook.length > 0) {
              mergeGradebookEntries(parsed.gradebook, false);
            }
          } catch {}
        }
      });
    }
  }

  function updateAuthDbProviderPanels() {
    const provider = el.authDbProvider?.value === 'apps_script' ? 'apps_script' : 'firebase';
    el.authFirebasePanel?.classList.toggle('hidden', provider !== 'firebase');
    el.authAppsScriptPanel?.classList.toggle('hidden', provider !== 'apps_script');
  }

  function openTeacherAuthModal(expandGuide = false) {
    el.authNewPasscode.value = '';
    el.authGoogleClientId.value = state.authConfig?.googleClientId || '';
    el.authGithubRepo.value = state.authConfig?.githubRepo || DEFAULT_GITHUB_REPO;
    el.authGithubToken.value = state.authConfig?.githubToken || '';
    const provider = state.authConfig?.dbProvider === 'apps_script' ? 'apps_script' : 'firebase';
    if (el.authDbProvider) el.authDbProvider.value = provider;
    if (el.authFirebaseProjectId) {
      el.authFirebaseProjectId.value =
        state.authConfig?.firebaseProjectId || DEFAULT_FIREBASE_CONFIG.projectId || '';
    }
    if (el.authFirebaseApiKey) {
      el.authFirebaseApiKey.value =
        state.authConfig?.firebaseApiKey || DEFAULT_FIREBASE_CONFIG.apiKey || '';
    }
    if (el.authFirebaseTeacherEmail) {
      el.authFirebaseTeacherEmail.value = state.authConfig?.firebaseTeacherEmail || '';
    }
    if (el.authFirebaseTeacherPassword) {
      el.authFirebaseTeacherPassword.value = state.authConfig?.firebaseTeacherPassword || '';
    }
    if (el.authGradebookSyncUrl) el.authGradebookSyncUrl.value = getGradebookSyncUrl();
    if (el.authGradebookKey) el.authGradebookKey.value = state.authConfig?.gradebookTeacherKey || '';
    updateAuthDbProviderPanels();
    if (el.firebaseGuideBox) {
      el.firebaseGuideBox.classList.toggle('hidden', !(expandGuide && provider === 'firebase'));
    }
    if (el.appsScriptGuideBox) {
      el.appsScriptGuideBox.classList.toggle('hidden', !(expandGuide && provider === 'apps_script'));
    }
    el.modalTeacherAuth.classList.remove('hidden');
  }

  async function publishTeacherPackToGitHub(silentIfNoToken = false) {
    const repo = (state.authConfig?.githubRepo || DEFAULT_GITHUB_REPO).trim();
    const token = (state.authConfig?.githubToken || '').trim();

    if (!token) {
      if (!silentIfNoToken) {
        openTeacherAuthModal(false);
        showToast('Enter a GitHub Fine-Grained Token once to enable 1-click Live Publish to all students.', 'info');
      }
      return;
    }

    // When user clicks "Publish Live to Students", promote the selected Draft (if any) to Published and save edits first
    let autoPromotedTitle = '';
    if (!silentIfNoToken) {
      const activeDraft = ensureTeacherDraft();
      if (activeDraft && activeDraft.status !== 'Published') {
        activeDraft.status = 'Published';
        teacherFormDirty = true;
        autoPromotedTitle = activeDraft.title || 'Selected question';
      }
      if (teacherFormDirty && teacherEditingDraft) {
        const saved = saveTeacherQuestion(true);
        if (!saved) return;
      }
    }

    // Serialize concurrent GitHub API PUTs so stale SHA never triggers HTTP 409 Conflict
    if (isPublishingLive) {
      pendingLivePublish = {
        silentIfNoToken: pendingLivePublish
          ? pendingLivePublish.silentIfNoToken && silentIfNoToken
          : silentIfNoToken
      };
      return;
    }

    isPublishingLive = true;
    const allTeacher = getTeacherQuestions();
    const publishedTeacher = allTeacher.filter((q) => q.status === 'Published');
    const remainingDraftCount = allTeacher.length - publishedTeacher.length;
    const activeBackend = getActiveCloudBackend();
    const fbPublic = getFirebaseConfig();
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      gradebookProvider: activeBackend?.type || state.authConfig?.dbProvider || 'firebase',
      firebaseConfig: fbPublic || { projectId: '', apiKey: '' },
      gradebookSyncUrl: getGradebookSyncUrl(),
      questions: publishedTeacher
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    const contentBase64 = btoa(unescape(encodeURIComponent(jsonStr)));
    const apiUrl = `https://api.github.com/repos/${repo}/contents/teacher-questions.json`;

    if (!silentIfNoToken && el.btnPublishLive) {
      el.btnPublishLive.disabled = true;
    }

    try {
      let sha = undefined;
      const getResp = await fetch(`${apiUrl}?ref=main&t=${Date.now()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json'
        }
      });
      if (getResp.ok) {
        const meta = await getResp.json();
        sha = meta.sha;
      }

      const putResp = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: `Publish ${publishedTeacher.length} teacher question(s) from Teacher Mode`,
          content: contentBase64,
          branch: 'main',
          ...(sha ? { sha } : {})
        })
      });

      if (!putResp.ok) {
        let errText = `GitHub HTTP ${putResp.status}`;
        try {
          const errData = await putResp.json();
          if (errData?.message) errText += `: ${errData.message}`;
        } catch {}
        throw new Error(errText);
      }

      const mainCount = publishedTeacher.filter((q) => q.source !== 'ai_teacher').length;
      const aiCount = publishedTeacher.filter((q) => q.source === 'ai_teacher').length;
      const promoNote = autoPromotedTitle ? `Marked "${autoPromotedTitle}" as Published & pushed ` : 'Published ';
      const draftNote =
        remainingDraftCount > 0
          ? ` (${remainingDraftCount} other Draft kept hidden)`
          : '';
      showToast(
        `${promoNote}Part 1 (${mainCount}) + Part 2 AI (${aiCount}) to GitHub!${draftNote} Students auto-sync in ~30–60s.`,
        'success'
      );
    } catch (err) {
      console.error('Live publish failed:', err);
      showToast(`Live publish failed: ${err.message}`, 'error');
    } finally {
      isPublishingLive = false;
      if (el.btnPublishLive) {
        el.btnPublishLive.disabled = false;
      }
      if (pendingLivePublish) {
        const nextReq = pendingLivePublish;
        pendingLivePublish = null;
        publishTeacherPackToGitHub(nextReq.silentIfNoToken);
      }
    }
  }

  function exportTeacherPack() {
    const publishedTeacher = getTeacherQuestions().filter((q) => q.status === 'Published');
    const activeBackend = getActiveCloudBackend();
    const fbPublic = getFirebaseConfig();
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      gradebookProvider: activeBackend?.type || state.authConfig?.dbProvider || 'firebase',
      firebaseConfig: fbPublic || { projectId: '', apiKey: '' },
      gradebookSyncUrl: getGradebookSyncUrl(),
      questions: publishedTeacher
    };
    downloadFile(JSON.stringify(payload, null, 2), 'teacher-questions.json', 'application/json');
    showToast(
      `Downloaded teacher-questions.json (${publishedTeacher.length} published). Replace it in your GitHub repo so all students sync!`,
      'success'
    );
  }

  function applyTheme(theme) {
    const mode = theme === 'light' ? 'light' : 'dark';
    state.theme = mode;
    const root = document.documentElement;
    if (mode === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      el.iconThemeSun?.classList.add('hidden');
      el.iconThemeMoon?.classList.remove('hidden');
      if (el.themeToggleLabel) el.themeToggleLabel.textContent = 'Dark';
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      el.iconThemeSun?.classList.remove('hidden');
      el.iconThemeMoon?.classList.add('hidden');
      if (el.themeToggleLabel) el.themeToggleLabel.textContent = 'Light';
    }
    if (monacoReady && typeof monaco !== 'undefined') {
      monaco.editor.setTheme(mode === 'light' ? 'vs' : 'vs-dark');
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
    saveState();
  }

  function updateAiModeBadge() {
    if (!el.aiModeBadge) return;
    const isLive = Boolean(state.aiConfig?.endpoint && state.aiConfig.endpoint.trim());
    if (isLive) {
      el.aiModeBadge.textContent = 'Live AI';
      el.aiModeBadge.className =
        'px-2 py-1 rounded text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30';
    } else {
      el.aiModeBadge.textContent = 'Offline Bank';
      el.aiModeBadge.className =
        'px-2 py-1 rounded text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700';
    }
  }

  function switchRole(role) {
    if (role === 'teacher' && state.session?.role !== 'teacher') {
      role = 'student';
      showToast('Students can only access Student Mode.', 'warning');
    }
    state.role = role;
    saveState();

    if (role === 'student') {
      el.btnRoleStudent.className =
        'px-3 sm:px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 bg-sky-600 text-white shadow-sm';
      el.btnRoleTeacher.className =
        'px-3 sm:px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 text-slate-400 hover:text-white';
      el.studentView.classList.remove('hidden');
      el.teacherView.classList.add('hidden');
      updateAiToolbarVisibility();
      renderStudentProblem();
      requestAnimationFrame(() => {
        if (monacoEditor) monacoEditor.layout();
      });
    } else {
      el.btnRoleTeacher.className =
        'px-3 sm:px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 bg-sky-600 text-white shadow-sm';
      el.btnRoleStudent.className =
        'px-3 sm:px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 text-slate-400 hover:text-white';
      el.studentView.classList.add('hidden');
      el.teacherView.classList.remove('hidden');
      updateAiToolbarVisibility();
      renderTeacherWorkspace();
    }
  }

  function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportAllData() {
    // Strip API key and passcode hash before exporting platform state
    const exportPayload = {
      ...state,
      session: null,
      aiConfig: { endpoint: state.aiConfig?.endpoint || '', apiKey: '', model: state.aiConfig?.model || '' },
      authConfig: {
        googleClientId: state.authConfig?.googleClientId || '',
        teacherPasscodeHash: '',
        githubRepo: state.authConfig?.githubRepo || DEFAULT_GITHUB_REPO,
        githubToken: '',
        dbProvider: state.authConfig?.dbProvider || 'firebase',
        firebaseProjectId: state.authConfig?.firebaseProjectId || '',
        firebaseApiKey: state.authConfig?.firebaseApiKey || '',
        firebaseTeacherEmail: '',
        firebaseTeacherPassword: '',
        gradebookSyncUrl: state.authConfig?.gradebookSyncUrl || '',
        gradebookTeacherKey: ''
      },
      exportedAt: new Date().toISOString()
    };
    const json = JSON.stringify(exportPayload, null, 2);
    downloadFile(json, `hkdse-ict-core-d-backup-${new Date().toISOString().slice(0, 10)}.json`, 'application/json');
    showToast('Exported platform state as JSON.', 'success');
  }

  function handleImportFile(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
          throw new Error('Invalid backup file: missing "questions" array.');
        }

        const ok = await showConfirm(
          'Import Platform Data',
          `Import ${parsed.questions.length} question(s) and ${(parsed.gradebook || []).length} gradebook record(s)? This will replace your current local state.`,
          'Import & Replace'
        );
        if (!ok) return;

        const base = DEFAULT_STATE();
        const keepSession = state.session;
        const keepAuth = state.authConfig;
        state = {
          ...base,
          ...parsed,
          questions: parsed.questions.map((q) => ({ ...q, source: q.source || 'teacher' })),
          gradebook: Array.isArray(parsed.gradebook) ? parsed.gradebook : [],
          drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
          aiConfig: state.aiConfig, // Keep current browser's AI credentials intact
          authConfig: keepAuth,
          session: keepSession
        };
        teacherEditingDraft = null;
        saveState();
        applySessionUI();
        showToast('Platform data imported successfully!', 'success');
      } catch (err) {
        showToast(`Import failed: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file);
  }

  async function handleResetAllData() {
    const ok = await showConfirm(
      'Reset All Platform Data',
      'This will delete all custom questions, student code drafts, and gradebook records, restoring only the 3 built-in starter questions. This cannot be undone.',
      'Reset Everything'
    );
    if (!ok) return;

    localStorage.removeItem(STORAGE_KEY);
    const keepSession = state.session;
    state = DEFAULT_STATE();
    state.session = keepSession;
    teacherEditingDraft = null;
    teacherFormDirty = false;
    saveState();
    el.resultsScorePill.classList.add('hidden');
    el.panelConsoleResults.innerHTML =
      '<p class="text-slate-500 text-xs italic">Submit your solution using "Submit & Grade" to see test case results.</p>';
    el.consoleStdoutBox.innerHTML =
      '<p class="text-slate-500 italic">Click "Run with Sample / Custom Input" to execute your Python program.</p>';
    applySessionUI();
    showToast('Platform reset to initial 3 starter questions.', 'info');
  }

  // --------------------------------------------------------------------------
  // 13. DESKTOP SPLIT-PANE RESIZERS
  // --------------------------------------------------------------------------
  function initSplitResizers() {
    const vResizer = document.getElementById('vertical-resizer');
    const hResizer = document.getElementById('horizontal-resizer');
    const leftPane = document.getElementById('left-pane');
    const editorPane = document.getElementById('editor-pane');
    const rightPane = document.getElementById('right-pane');

    if (vResizer && leftPane) {
      let dragging = false;
      vResizer.addEventListener('mousedown', () => {
        dragging = true;
        vResizer.classList.add('active');
        document.body.style.cursor = 'col-resize';
      });
      window.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        const pct = Math.min(65, Math.max(25, (e.clientX / window.innerWidth) * 100));
        leftPane.style.width = `${pct}%`;
        if (monacoEditor) monacoEditor.layout();
      });
      window.addEventListener('mouseup', () => {
        if (!dragging) return;
        dragging = false;
        vResizer.classList.remove('active');
        document.body.style.cursor = '';
      });
    }

    if (hResizer && editorPane && rightPane) {
      let draggingH = false;
      hResizer.addEventListener('mousedown', () => {
        draggingH = true;
        hResizer.classList.add('active');
        document.body.style.cursor = 'row-resize';
      });
      window.addEventListener('mousemove', (e) => {
        if (!draggingH) return;
        const rect = rightPane.getBoundingClientRect();
        const relY = e.clientY - rect.top;
        const pct = Math.min(78, Math.max(25, (relY / rect.height) * 100));
        editorPane.style.height = `${pct}%`;
        if (monacoEditor) monacoEditor.layout();
      });
      window.addEventListener('mouseup', () => {
        if (!draggingH) return;
        draggingH = false;
        hResizer.classList.remove('active');
        document.body.style.cursor = '';
      });
    }
  }

  // --------------------------------------------------------------------------
  // 14. EVENT LISTENERS & SERVICE WORKER REGISTRATION
  // --------------------------------------------------------------------------
  function bindEvents() {
    el.btnRetryPyodide.addEventListener('click', initPyodideRuntime);

    // Auth Gate listeners
    el.btnAuthThemeToggle?.addEventListener('click', toggleTheme);
    el.tabLoginStudent?.addEventListener('click', () => switchLoginTab('student'));
    el.tabLoginTeacher?.addEventListener('click', () => switchLoginTab('teacher'));

    el.formLoginStudent?.addEventListener('submit', (e) => {
      e.preventDefault();
      el.loginStudentError.classList.add('hidden');
      const email = el.loginStudentEmail.value.trim().toLowerCase();
      const name = el.loginStudentName.value.trim();
      const bigClass = el.loginStudentBigClass.value.trim();
      const bigClassNo = el.loginStudentBigClassNo.value.trim();
      const smallClass = el.loginStudentSmallClass.value.trim();
      const smallClassNo = el.loginStudentSmallClassNo.value.trim();

      if (!isValidSchoolEmail(email)) {
        el.loginStudentError.textContent = 'Access denied: Please use your school Gmail account ending with @ghs.edu.hk.';
        el.loginStudentError.classList.remove('hidden');
        return;
      }
      if (!name || !bigClass || !bigClassNo || !smallClass || !smallClassNo) {
        el.loginStudentError.textContent = 'Please fill in your Name, Big Class, Big Class No., Small Class, and Small Class No.';
        el.loginStudentError.classList.remove('hidden');
        return;
      }

      const clientId = (state.authConfig?.googleClientId || DEFAULT_GOOGLE_CLIENT_ID || '').trim();
      if (clientId && (!verifiedGoogleStudent || verifiedGoogleStudent.email !== email)) {
        el.loginStudentError.textContent = 'Please click "Sign in with Google" using your @ghs.edu.hk account first.';
        el.loginStudentError.classList.remove('hidden');
        return;
      }

      state.session = {
        role: 'student',
        email,
        name,
        bigClass,
        bigClassNo,
        smallClass,
        smallClassNo,
        verifiedByGoogle: Boolean(verifiedGoogleStudent)
      };
      state.role = 'student';
      state.lastStudent = { name, bigClass, bigClassNo, smallClass, smallClassNo };
      saveState();
      applySessionUI();
      showToast(`Welcome, ${name} (${formatStudentClassLabel(state.session)})!`, 'success');
    });

    el.formLoginTeacher?.addEventListener('submit', async (e) => {
      e.preventDefault();
      el.loginTeacherError.classList.add('hidden');
      const email = el.loginTeacherEmail.value.trim().toLowerCase();
      const passcode = el.loginTeacherPasscode.value;
      if (!email || !passcode) return;

      if (!ALLOWED_TEACHER_EMAILS.includes(email)) {
        el.loginTeacherError.textContent = 'Access denied: This email is not on the authorized teacher list.';
        el.loginTeacherError.classList.remove('hidden');
        return;
      }

      const enteredHash = await sha256Hex(passcode);
      const expectedHash = state.authConfig?.teacherPasscodeHash || DEFAULT_TEACHER_PASSCODE_HASH;
      if (enteredHash !== expectedHash) {
        el.loginTeacherError.textContent = 'Incorrect teacher passcode.';
        el.loginTeacherError.classList.remove('hidden');
        return;
      }

      state.session = {
        role: 'teacher',
        email,
        name: 'Teacher',
        studentClass: '',
        classNo: '',
        verifiedByGoogle: false
      };
      if (!state.authConfig.firebaseTeacherPassword) {
        state.authConfig.firebaseTeacherEmail = email;
        state.authConfig.firebaseTeacherPassword = passcode;
        state.authConfig.firebaseTeacherAutoCaptured = true;
      }
      firebaseAuthCache = { email: '', idToken: '', expiresAt: 0 };
      state.role = 'teacher';
      el.loginTeacherPasscode.value = '';
      saveState();
      applySessionUI();
      showToast(`Signed in as Teacher (${email})`, 'success');
    });

    el.btnSignOut?.addEventListener('click', signOutSession);

    // Edit Student Profile modal
    el.btnStudentProfile?.addEventListener('click', () => {
      if (!state.session) return;
      el.profileStudentEmail.value = state.session.email || '';
      el.profileStudentName.value = state.session.name || '';
      el.profileStudentBigClass.value = state.session.bigClass || '';
      el.profileStudentBigClassNo.value = state.session.bigClassNo || '';
      el.profileStudentSmallClass.value = state.session.smallClass || '';
      el.profileStudentSmallClassNo.value = state.session.smallClassNo || '';
      el.modalStudentProfile.classList.remove('hidden');
    });
    el.btnCloseProfileModal?.addEventListener('click', () => el.modalStudentProfile.classList.add('hidden'));
    el.btnCancelProfileModal?.addEventListener('click', () => el.modalStudentProfile.classList.add('hidden'));
    el.formStudentProfile?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = el.profileStudentName.value.trim();
      const bigClass = el.profileStudentBigClass.value.trim();
      const bigClassNo = el.profileStudentBigClassNo.value.trim();
      const smallClass = el.profileStudentSmallClass.value.trim();
      const smallClassNo = el.profileStudentSmallClassNo.value.trim();
      if (!name || !bigClass || !bigClassNo || !smallClass || !smallClassNo || !state.session) return;
      state.session.name = name;
      state.session.bigClass = bigClass;
      state.session.bigClassNo = bigClassNo;
      state.session.smallClass = smallClass;
      state.session.smallClassNo = smallClassNo;
      state.lastStudent = { name, bigClass, bigClassNo, smallClass, smallClassNo };
      saveState();
      applySessionUI();
      el.modalStudentProfile.classList.add('hidden');
      showToast('Student profile updated.', 'success');
    });

    // Role & Theme switching
    el.btnRoleStudent.addEventListener('click', () => switchRole('student'));
    el.btnRoleTeacher.addEventListener('click', () => switchRole('teacher'));
    el.btnThemeToggle.addEventListener('click', toggleTheme);

    // Student Mode 2-Part Switcher & Teacher Pack Sync
    el.btnPartTeacher?.addEventListener('click', () => switchStudentSection('teacher'));
    el.btnPartAi?.addEventListener('click', () => switchStudentSection('ai'));
    el.btnAiSubMine?.addEventListener('click', () => switchAiSubSection('mine'));
    el.btnAiSubTeacher?.addEventListener('click', () => switchAiSubSection('teacher'));
    el.btnDeleteMyAi?.addEventListener('click', deleteCurrentStudentAiQuestion);
    el.btnQuickAiGenerate?.addEventListener('click', handleGenerateNewQuestion);
    el.btnRefreshTeacherPack?.addEventListener('click', () => loadTeacherPackFromServer(false));
    el.btnRefreshAiTeacher?.addEventListener('click', () => loadTeacherPackFromServer(false));
    el.inputStudentPackFile?.addEventListener('change', (ev) => {
      const file = ev.target.files?.[0];
      ev.target.value = '';
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const parsed = JSON.parse(evt.target.result);
          const list = Array.isArray(parsed) ? parsed : parsed?.questions;
          const count = mergeTeacherPackQuestions(list);
          showToast(
            count > 0 ? `Loaded ${count} teacher question(s)!` : 'No valid questions found in file.',
            count > 0 ? 'success' : 'warning'
          );
        } catch (err) {
          showToast(`Invalid pack file: ${err.message}`, 'error');
        }
      };
      reader.readAsText(file);
    });

    // Data controls
    el.btnExportData.addEventListener('click', exportAllData);
    el.inputImportFile.addEventListener('change', handleImportFile);
    el.btnResetAll.addEventListener('click', handleResetAllData);

    // AI Question Generator
    el.btnAiGenerate.addEventListener('click', handleGenerateNewQuestion);
    el.btnAiSettings.addEventListener('click', () => {
      el.aiEndpointUrl.value = state.aiConfig?.endpoint || '';
      el.aiApiKey.value = state.aiConfig?.apiKey || '';
      el.aiModelName.value = state.aiConfig?.model || '';
      el.modalAiSettings.classList.remove('hidden');
    });
    el.btnCloseAiSettings.addEventListener('click', () => el.modalAiSettings.classList.add('hidden'));
    el.btnCancelAiSettings.addEventListener('click', () => el.modalAiSettings.classList.add('hidden'));
    el.btnPresetGemini?.addEventListener('click', () => {
      el.aiEndpointUrl.value = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent';
      el.aiModelName.value = 'gemini-4-hydrogen';
      el.aiApiKey.focus();
      showToast('Filled native Gemini 4 Hydrogen endpoint & model. Paste your Gemini API key to save.', 'info');
    });
    el.btnClearAiSettings.addEventListener('click', () => {
      state.aiConfig = { endpoint: '', apiKey: '', model: '' };
      saveState();
      updateAiModeBadge();
      el.modalAiSettings.classList.add('hidden');
      showToast('Reverted to built-in offline mock generator.', 'info');
    });
    el.formAiSettings.addEventListener('submit', (e) => {
      e.preventDefault();
      state.aiConfig = {
        endpoint: el.aiEndpointUrl.value.trim(),
        apiKey: el.aiApiKey.value.trim(),
        model: el.aiModelName.value.trim()
      };
      saveState();
      updateAiModeBadge();
      el.modalAiSettings.classList.add('hidden');
      showToast(
        state.aiConfig.endpoint
          ? 'Custom AI endpoint saved locally.'
          : 'Using offline mock generator.',
        'success'
      );
    });

    // Student Mode controls
    el.studentQuestionSelect.addEventListener('change', () => {
      if (!el.studentQuestionSelect.value) return;
      setActiveQuestionIdForView(el.studentQuestionSelect.value);
      saveState();
      const q = getActiveQuestion();
      if (q) el.consoleStdin.value = q.sample_input;
      renderStudentProblem();
    });

    el.studentTopicPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.topic-pill');
      if (!btn) return;
      state.studentTopicFilter = btn.dataset.topic;
      saveState();
      renderStudentProblem();
    });

    el.btnFontDec.addEventListener('click', () => {
      state.editorFontSize = Math.max(11, (state.editorFontSize || 14) - 1);
      if (monacoEditor) monacoEditor.updateOptions({ fontSize: state.editorFontSize });
      saveState();
    });

    el.btnFontInc.addEventListener('click', () => {
      state.editorFontSize = Math.min(22, (state.editorFontSize || 14) + 1);
      if (monacoEditor) monacoEditor.updateOptions({ fontSize: state.editorFontSize });
      saveState();
    });

    el.btnResetCode.addEventListener('click', async () => {
      const q = getActiveQuestion();
      if (!q) return;
      const ok = await showConfirm(
        'Reset to Starter Code',
        'Discard your current code for this question and restore the starter template?',
        'Reset Code'
      );
      if (!ok) return;
      delete state.drafts[q.id];
      saveState();
      setEditorCode(q.starter_code);
      showToast('Editor reset to starter code.', 'info');
    });

    el.btnViewSolution.addEventListener('click', () => {
      const q = getActiveQuestion();
      if (!q) {
        showToast('Please select a published question first.', 'warning');
        return;
      }
      openSolutionModal(q, 'student');
    });

    el.btnCloseSolution.addEventListener('click', () => el.modalSolution.classList.add('hidden'));
    el.modalSolution.addEventListener('click', (e) => {
      if (e.target === el.modalSolution) el.modalSolution.classList.add('hidden');
    });
    el.btnCopySolution.addEventListener('click', copySolutionInModal);
    el.btnVerifySolution.addEventListener('click', verifySolutionInModal);
    el.btnLoadSolution.addEventListener('click', loadSolutionIntoEditor);

    el.tabConsoleRun.addEventListener('click', () => switchConsoleTab('run'));
    el.tabConsoleInteractive?.addEventListener('click', () => switchConsoleTab('interactive'));
    el.tabConsoleResults.addEventListener('click', () => switchConsoleTab('results'));

    el.btnInteractiveStart?.addEventListener('click', startInteractiveRun);
    el.btnInteractiveStop?.addEventListener('click', stopInteractiveRun);
    el.btnInteractiveClear?.addEventListener('click', () => clearInteractiveTerminal(false));
    el.interactiveInputForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      submitInteractiveInputLine();
    });
    el.interactiveTerminalBox?.addEventListener('click', (e) => {
      if (interactiveSession.status === 'waiting_input' && e.target !== el.interactiveStdinInput) {
        el.interactiveStdinInput?.focus();
      }
    });

    el.btnLoadSampleInput.addEventListener('click', () => {
      const q = getActiveQuestion();
      if (q) {
        el.consoleStdin.value = q.sample_input;
        showToast('Sample input loaded.', 'info');
      }
    });
    el.btnClearInput.addEventListener('click', () => {
      el.consoleStdin.value = '';
    });

    el.btnRunCode.addEventListener('click', runWithCustomInput);
    el.btnSubmitGrade.addEventListener('click', openStudentSubmitModal);

    // Student Submit Modal
    el.btnCloseSubmitModal.addEventListener('click', () => el.modalStudentSubmit.classList.add('hidden'));
    el.btnCancelSubmitModal.addEventListener('click', () => el.modalStudentSubmit.classList.add('hidden'));
    el.formStudentSubmit.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = el.inputStudentName.value.trim();
      const bigClass = el.inputStudentBigClass.value.trim();
      const bigClassNo = el.inputStudentBigClassNo.value.trim();
      const smallClass = el.inputStudentSmallClass.value.trim();
      const smallClassNo = el.inputStudentSmallClassNo.value.trim();
      if (!name || !bigClass || !bigClassNo || !smallClass || !smallClassNo) return;
      el.modalStudentSubmit.classList.add('hidden');
      submitAndGrade(name, bigClass, bigClassNo, smallClass, smallClassNo);
    });

    // Teacher Mode controls
    el.tabTeacherQuestions.addEventListener('click', () => switchTeacherTab('questions'));
    el.tabTeacherAi?.addEventListener('click', () => switchTeacherTab('ai_questions'));
    el.tabTeacherGradebook.addEventListener('click', () => switchTeacherTab('gradebook'));
    el.btnTeacherNewQ.addEventListener('click', createBlankQuestion);
    el.btnPublishLive?.addEventListener('click', () => publishTeacherPackToGitHub(false));
    el.btnPublishPack?.addEventListener('click', exportTeacherPack);
    el.btnTeacherAuth?.addEventListener('click', () => openTeacherAuthModal(false));
    el.btnOpenGbSetup?.addEventListener('click', () => openTeacherAuthModal(true));
    el.btnSyncGradebook?.addEventListener('click', () => syncGradebookFromCloud(false));
    el.authDbProvider?.addEventListener('change', updateAuthDbProviderPanels);
    el.btnToggleFirebaseGuide?.addEventListener('click', () => {
      el.firebaseGuideBox?.classList.toggle('hidden');
    });
    el.btnCopyFirebaseRules?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(FIREBASE_RULES_TEMPLATE);
        showToast('Copied Firestore Security Rules to clipboard!', 'success');
      } catch {
        showToast('Could not access clipboard automatically.', 'warning');
      }
    });
    el.btnToggleAppsScript?.addEventListener('click', () => {
      el.appsScriptGuideBox?.classList.toggle('hidden');
    });
    el.btnCopyAppsScript?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(APPS_SCRIPT_TEMPLATE);
        showToast('Copied Google Apps Script code to clipboard!', 'success');
      } catch {
        showToast('Could not access clipboard automatically.', 'warning');
      }
    });
    el.btnCloseTeacherAuth?.addEventListener('click', () => el.modalTeacherAuth.classList.add('hidden'));
    el.btnCancelTeacherAuth?.addEventListener('click', () => el.modalTeacherAuth.classList.add('hidden'));
    el.formTeacherAuth?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newPass = el.authNewPasscode.value;
      const clientId = el.authGoogleClientId.value.trim();
      const githubRepo = el.authGithubRepo.value.trim() || DEFAULT_GITHUB_REPO;
      const githubToken = el.authGithubToken.value.trim();
      const dbProvider = el.authDbProvider?.value === 'apps_script' ? 'apps_script' : 'firebase';
      const firebaseProjectId = (el.authFirebaseProjectId?.value || '').trim();
      const firebaseApiKey = (el.authFirebaseApiKey?.value || '').trim();
      const firebaseTeacherEmail = (el.authFirebaseTeacherEmail?.value || '').trim();
      const firebaseTeacherPassword = el.authFirebaseTeacherPassword?.value || '';
      const gbSyncUrl = (el.authGradebookSyncUrl?.value || '').trim();
      const gbKey = (el.authGradebookKey?.value || '').trim();
      if (newPass) {
        state.authConfig.teacherPasscodeHash = await sha256Hex(newPass);
      }
      state.authConfig.googleClientId = clientId;
      state.authConfig.githubRepo = githubRepo;
      state.authConfig.githubToken = githubToken;
      state.authConfig.dbProvider = dbProvider;
      state.authConfig.firebaseProjectId = firebaseProjectId;
      state.authConfig.firebaseApiKey = firebaseApiKey;
      state.authConfig.firebaseTeacherEmail = firebaseTeacherEmail;
      state.authConfig.firebaseTeacherPassword = firebaseTeacherPassword;
      state.authConfig.firebaseTeacherAutoCaptured = false;
      state.authConfig.gradebookSyncUrl = gbSyncUrl;
      state.authConfig.gradebookTeacherKey = gbKey;
      firebaseAuthCache = { email: '', idToken: '', expiresAt: 0 };
      saveState();
      el.modalTeacherAuth.classList.add('hidden');
      updateGradebookSyncBanner();
      showToast('Access & Cloud Database settings saved.', 'success');
      if (hasCloudDatabaseConfigured() && state.session?.role === 'teacher') {
        syncGradebookFromCloud(false);
        publishTeacherPackToGitHub(true);
      }
    });
    el.teacherSearchQ.addEventListener('input', renderTeacherQuestionList);

    el.gbFilterBigClass?.addEventListener('change', renderGradebookView);
    el.gbFilterSmallClass?.addEventListener('change', renderGradebookView);
    el.gbFilterQuestion.addEventListener('change', renderGradebookView);
    el.gbFilterScore?.addEventListener('change', renderGradebookView);
    el.gbFilterStudent.addEventListener('input', renderGradebookView);
    el.gradebookTableHead?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gb-sort]');
      if (!btn) return;
      const sortKey = btn.dataset.gbSort;
      if (gbSortState.key === sortKey) {
        gbSortState.dir = gbSortState.dir === 'asc' ? 'desc' : 'asc';
      } else {
        gbSortState.key = sortKey;
        gbSortState.dir = sortKey === 'timestamp' || sortKey === 'score' ? 'desc' : 'asc';
      }
      renderGradebookView();
    });
    el.btnGbResetFilters?.addEventListener('click', () => {
      if (el.gbFilterBigClass) el.gbFilterBigClass.value = 'ALL';
      if (el.gbFilterSmallClass) el.gbFilterSmallClass.value = 'ALL';
      el.gbFilterQuestion.value = 'ALL';
      if (el.gbFilterScore) el.gbFilterScore.value = 'ALL';
      el.gbFilterStudent.value = '';
      renderGradebookView();
    });
    el.inputImportSubmissions?.addEventListener('change', importSubmissionsFromFile);
    el.btnExportCsv.addEventListener('click', exportGradebookCsv);
    el.btnClearGradebook.addEventListener('click', async () => {
      if (state.gradebook.length === 0) return;
      const backend = getActiveCloudBackend();
      const ok = await showConfirm(
        'Clear Gradebook',
        `Delete all ${state.gradebook.length} recorded student submission(s)${backend ? ' (and clear cloud database records)' : ''}? Questions will not be affected.`,
        'Clear Gradebook'
      );
      if (!ok) return;
      state.gradebook = [];
      saveState();
      updateTeacherBadges();
      renderGradebookView();
      if (backend?.type === 'firebase') {
        try {
          const headers = await firebaseHeaders(backend.apiKey, true);
          const listResp = await fetch(
            `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(backend.projectId)}/databases/(default)/documents/submissions?pageSize=300&key=${encodeURIComponent(backend.apiKey)}`,
            { headers }
          );
          if (listResp.ok) {
            const listData = await listResp.json();
            const docNames = (listData.documents || []).map((d) => d.name).filter(Boolean);
            for (let i = 0; i < docNames.length; i += 500) {
              const writes = docNames.slice(i, i + 500).map((name) => ({ delete: name }));
              await fetch(
                `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(backend.projectId)}/databases/(default)/documents:batchWrite?key=${encodeURIComponent(backend.apiKey)}`,
                { method: 'POST', headers, body: JSON.stringify({ writes }) }
              );
            }
          }
        } catch {}
      } else if (backend?.type === 'apps_script') {
        try {
          await fetch(backend.url, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'clear',
              key: (state.authConfig?.gradebookTeacherKey || '').trim()
            })
          });
        } catch {}
      }
      showToast('Gradebook cleared.', 'info');
    });

    el.btnCloseInspect.addEventListener('click', () => el.modalInspectCode.classList.add('hidden'));
    el.modalInspectCode.addEventListener('click', (e) => {
      if (e.target === el.modalInspectCode) el.modalInspectCode.classList.add('hidden');
    });
  }

  function registerOfflineServiceWorker() {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker
        .register('./sw.js')
        .catch((err) => console.warn('Service worker registration skipped:', err));
    }
  }

  // --------------------------------------------------------------------------
  // 15. BOOTSTRAP APPLICATION
  // --------------------------------------------------------------------------
  function bootstrap() {
    applyTheme(state.theme || 'dark');
    updateAiModeBadge();
    bindEvents();
    initSplitResizers();
    initMonacoEditor();
    applySessionUI();
    initPyodideRuntime();
    loadTeacherPackFromServer(true);
    pushPendingSubmissionsToCloud();
    startStudentAutoSyncLoop();
    registerOfflineServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
