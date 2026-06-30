export const sendEmail = async (subject, data) => {
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdarlqgd';

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        subject: subject,
        ...data
      })
    });

    if (!response.ok) {
      console.error('Failed to send email via Formspree', await response.text());
    } else {
      console.log('Email sent successfully!');
    }
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
