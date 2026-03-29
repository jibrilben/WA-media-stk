import mediaService from "../services/mediaService.js";
import paymentService from "../services/paymentService.js";

class Flow {
  constructor(req) {
    this.req = req;
    this.state = {
      creator: null,
      viewer: null,
      business: null,
      media: null,
      locked: false,
      payment: null,
      error: null
    };
  }

  extractActors() {
    const { creator, viewer, business, media } = this.req.body;
    this.state.creator = creator;
    this.state.viewer = viewer;
    this.state.business = business;
    this.state.media = media;
    return this;
  }

  validateMedia() {
    if (!this.state.media) {
      this.state.error = "Enter media to lock";
    }
    return this;
  }

  lockMedia() {
    if (!this.state.error) {
      this.state.locked = mediaService.lock(this.state.media);
    }
    return this;
  }

  async initiatePayment() {
    if (!this.state.error) {
      this.state.payment = await paymentService.stkPush(
        this.state.viewer,
        this.state.media.price,
        this.state.creator,
        this.state.business,
        this.state.media
      );
    }
    return this;
  }

  send(res) {
    if (this.state.error) return res.status(400).json({ error: this.state.error });
    return res.json({
      message: "Payment initiated, complete STK push to unlock media",
      paymentId: this.state.payment?.id,
      locked: this.state.locked
    });
  }
}

export default Flow;

