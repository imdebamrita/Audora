export interface CreateLectureData {
  topic: string;
  chunks: number;
  fileContent?: string; // For uploaded files
}

export interface LectureResponse {
  success: boolean;
  data?: any;
  error?: string;
}

export interface DeleteLectureData {
  lectureId: string;
}
