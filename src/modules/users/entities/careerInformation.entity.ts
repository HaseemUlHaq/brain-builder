import * as mongoose from 'mongoose';
import { Document, Schema } from 'mongoose';

export const careerInformationSchema = new mongoose.Schema({
  userId: { type: Schema.Types.ObjectId, required: true, ref: 'Users' },
  email: { type: String, required: false },
  linkToLinkedInProfile: { type: String, required: false },
  yearsOfProfessionalExperience: { type: String, required: false },
  highestAcademicDegree: { type: String, required: false },
  industriesWorkedIn: { type: Array<String>, required: false },
  rolesWorkedIn: { type: Array<String>, required: false },
  skills: { type: Array<String>, required: false },
  profession: { type: String, required: false },
  currentAddress: { type: String, required: false },
  locationsWorkedIn: { type: Array<String>, required: false },
  applicantName: { type: String, required: false },
  contactNumber: { type: String, required: false },
  currentEmployer: { type: String, required: false },
  resume: { type: String, required: false },
  currentJobTitle: { type: String, required: false },
  pronouns: { type: String, required: false },
  cnic: { type: String, required: false },
  designation: { type: String, required: false },

});

export interface CareerInformation extends Document {
  email: string;
  linkToLinkedInProfile: string;
  yearsOfProfessionalExperience: string;
  highestAcademicDegree: string;
  industriesWorkedIn: Array<string>;
  rolesWorkedIn: Array<string>;
  skills: Array<string>;
  profession: string;
  currentAddress: string;
  locationsWorkedIn: Array<string>;
  applicantName: string;
  contactNumber: string;
  currentEmployer: string;
  resume: string;
  currentJobTitle: string;
  pronouns: string;
  designation: string;
  cnic: string;
}

export type CareerInformationType = {
  email?: string;
  linkToLinkedInProfile?: string;
  yearsOfProfessionalExperience?: string;
  highestAcademicDegree?: string;
  industriesWorkedIn?: Array<string>;
  rolesWorkedIn?: Array<string>;
  skills?: Array<string>;
  profession?: string;
  currentAddress?: string;
  locationsWorkedIn?: Array<string>;
  applicantName?: string;
  contactNumber?: string;
  currentEmployer?: string;
  resume?: string;
  currentJobTitle?: string;
  pronouns: string;
  designation?: string;
  cnic?: string;
};
