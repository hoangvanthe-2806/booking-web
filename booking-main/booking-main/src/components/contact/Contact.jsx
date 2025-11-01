import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import { Col, Container, Row } from 'react-bootstrap';

const Contact = () => {
  const form = useRef();
  const [disabled, setDisabled] = useState(false);
  const [alertInfo, setAlertInfo] = useState({
    display: false,
    message: '',
    type: '',
  });

  // Shows alert message for form submission feedback
  const toggleAlert = (message, type) => {
    setAlertInfo({ display: true, message, type });

    // Hide alert after 5 seconds
    setTimeout(() => {
      setAlertInfo({ display: false, message: '', type: '' });
    }, 5000);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setDisabled(true);

    emailjs
      .sendForm(
        'service_780nheb',
        'template_w8530kd',
        form.current,
        'deuSM-1f-4qB8KVql'
      )
      .then(
        (result) => {
          console.log('SUCCESS!', result.text);
          toggleAlert('Gửi tin nhắn thành công!', 'success');
          form.current.reset();
        },
        (error) => {
          console.error('FAILED...', error.text);
          toggleAlert('Gửi tin nhắn thất bại, vui lòng thử lại.', 'danger');
        }
      )
      .finally(() => {
        setDisabled(false);
      });
  };

  return (
    <>
      <div>
        <div className="my-5">
          <Container>
            <Row>
              {/* Địa chỉ */}
              <Col lg={4}>
                <div className="d-flex align-items-center rounded py-4" style={{background:"#f2eeee"}}>
                  <LocationOnOutlinedIcon sx={{ fontSize: 45 }} color="primary" className='mx-3'/>
                  <div>
                    <h5>Vị Trí Của Chúng Tôi</h5>
                    <p>Khách sạn của chúng tôi tọa lạc tại vị trí đắc địa, dễ dàng tiếp cận các điểm tham quan và tiện ích của thành phố.</p>
                    <a href="#" className="text-warning-emphasis">20 Tống Nhân Phúc, Phường 9, Quận 5, TP.HCM</a>
                  </div>
                </div>
              </Col>

              {/* Số điện thoại */}
              <Col lg={4}>
                <div className="d-flex align-items-center rounded py-4" style={{background:"#f2eeee"}}>
                  <LocalPhoneOutlinedIcon sx={{ fontSize: 45 }} color="primary" className='mx-3'/>
                  <div>
                    <h5>Điện Thoại</h5>
                    <p>Đội ngũ nhân viên của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7. Hãy liên hệ với chúng tôi qua số điện thoại sau:</p>
                    <a href="#" className='text-warning-emphasis'>+84 28 1234 5678</a>
                    <a href="#" className='text-warning-emphasis'>+84 28 8765 4321</a>
                  </div>
                </div>
              </Col>

              {/* Email */}
              <Col lg={4}>
                <div className="d-flex align-items-center rounded py-4" style={{background:"#f2eeee"}}>
                  <MailOutlinedIcon sx={{ fontSize: 45 }} color="primary" className='mx-3'/>
                  <div>
                    <h5>Email</h5>
                    <p>Gửi email cho chúng tôi nếu bạn có bất kỳ câu hỏi hoặc yêu cầu đặc biệt nào. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.</p>
                    <a href="#" className='text-warning-emphasis'>info@hotelresolt.com</a>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
        <div className='row bg-light bg-gradient'>
          <div className="col-lg-6">
            <div className="container">
              <div className="text-block">
                <div className="h3 my-5">Liên Hệ Với Chúng Tôi</div>
                <div className="tbc-separator"></div>
                <div className="contactform-wrap">
                  <form ref={form} className="comment-form" onSubmit={sendEmail} id="contactform">
                    <fieldset>
                      <div id="message"></div>
                      <div className="row my-3">
                        <div className="col-sm-6 mb-3">
                          <input
                            type="text"
                            name="name"
                            id="name"
                            className="form-control"
                            placeholder="Họ và tên *"
                            required
                          />
                        </div>
                        <div className="col-sm-6 mb-3">
                          <input
                            type="email"
                            name="email"
                            id="email"
                            className="form-control"
                            placeholder="Địa chỉ email *"
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <input
                          type="text"
                          name="title"
                          className="form-control"
                          placeholder="Tiêu đề *"
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <textarea
                          name="message"
                          id="comments"
                          className="form-control"
                          cols="40"
                          rows="3"
                          placeholder="Nội dung tin nhắn *"
                          spellCheck="false"
                          required
                        ></textarea>
                      </div>
                      <button className="btn btn-dark my-5" id="submit_cnt" type="submit" disabled={disabled}>
                        Gửi Tin Nhắn
                      </button>
                    </fieldset>
                  </form>
                  {alertInfo.display && (
                    <div className={`alert alert-${alertInfo.type} alert-dismissible mt-5`} role='alert'>
                      {alertInfo.message}
                      <button
                        type='button'
                        className='btn-close'
                        data-bs-dismiss='alert'
                        aria-label='Close'
                        onClick={() => setAlertInfo({ display: false, message: '', type: '' })}
                      ></button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className='col-lg-6'>
            <div className="container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.746776096385!2d106.77242407609585!3d10.830680489321397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317526ffdc466379%3A0x89b09531e82960d!2zMjAgVMSDbmcgTmjGoW4gUGjDuiwgUGjGsOG7m2MgTG9uZyBCLCBRdeG6rW4gOSwgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oIDcwMDAwMCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1718203546528!5m2!1svi!2s" 
                width="100%" 
                height="450" 
                style={{ border: "0px" }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
