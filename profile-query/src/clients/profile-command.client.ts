import axios from "axios";
import https from "https";
import { config } from "../config";

export class ProfileCommandClient {
  private httpsAgent = new https.Agent({
    rejectUnauthorized: false,
  });

  private getBasicAuthHeader(): string {
    const credentials = `${config.apiKey}:${config.apiSecret}`;
    const encodedCredentials = Buffer.from(credentials).toString("base64");

    return `Basic ${encodedCredentials}`;
  }

  async getProfileById(profileId: string) {
    // console.log("profile url:", config.profileCommandServiceUrl,);
    // console.log("id final url:", `${config.profileCommandServiceUrl}/profiles/${profileId}`, );

    const response = await axios.get(
      `${config.profileCommandServiceUrl}/profiles/${profileId}`,
      {
        headers: {
          Authorization: this.getBasicAuthHeader(),
        },
        httpsAgent: this.httpsAgent,
      },
    );

    return response.data;
  }

  async getAllProfiles() {
    console.log("final url:", `${config.profileCommandServiceUrl}/profiles`);
    const response = await axios.get(
      `${config.profileCommandServiceUrl}/profiles`,
      {
        headers: {
          Authorization: this.getBasicAuthHeader(),
        },
        httpsAgent: this.httpsAgent,
      },
    );

    return response.data;
  }
}
