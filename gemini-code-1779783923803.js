function createAccountingQuizForm() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  
  // สร้าง Google Form ใหม่
  var form = FormApp.create('แบบทดสอบ วิชา การบัญชีขั้นสูง 2 (133 ข้อ)')
                    .setIsQuiz(true) // ตั้งค่าให้เป็นตัวเก็บคะแนน (Quiz)
                    .setAllowResponseEdits(false)
                    .setPublishingSummary(true);
  
  // วนลูปอ่านข้อมูลจากตาราง (เริ่มแถวที่ 2 ข้ามหัวตาราง)
  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    var questionText = row[0];
    var optA = row[1];
    var optB = row[2];
    var optC = row[3];
    var optD = row[4];
    var correctAnswer = row[5];
    var feedbackText = row[6];
    
    if(!questionText) continue; // ถ้าแถวไหนว่างให้ข้าม
    
    var item = form.addMultipleChoiceItem();
    item.setTitle(questionText)
        .setPoints(1) // กำหนดข้อละ 1 คะแนน
        .setRequired(true);
        
    // สร้างรายการตัวเลือกและกำหนดข้อที่ถูก
    var choices = [];
    var options = [optA, optB, optC, optD];
    
    for (var j = 0; j < options.length; j++) {
      var isCorrect = (options[j].toString().trim() === correctAnswer.toString().trim());
      choices.push(item.createChoice(options[j], isCorrect));
    }
    
    item.setChoices(choices);
    
    // ใส่ระบบเฉลยและเหตุผล (Feedback)
    if(feedbackText) {
      var feedback = FormApp.createFeedback()
                            .setText(feedbackText)
                            .build();
      item.setFeedbackForCorrect(feedback);
      item.setFeedbackForIncorrect(feedback);
    }
  }
  
  Logger.log('สร้าง Google Form สำเร็จแล้ว! ลิงก์สำหรับแก้ไข: ' + form.getEditUrl());
}