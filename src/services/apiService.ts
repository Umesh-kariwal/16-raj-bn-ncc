// =============================================================================
// 16 RAJ BN NCC - SERVERLESS API CLIENT
// =============================================================================

const TOKEN_KEY = '16raj_auth_token';

export class ApiService {
  public static getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  public static setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  public static clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  private static async request<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {})
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(endpoint, { ...options, headers });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error ${response.status}`);
      }

      return data.data;
    } catch (err: any) {
      console.warn(`API request to ${endpoint} failed:`, err.message);
      throw err;
    }
  }

  // --- AUTH ENDPOINTS ---
  public static async login(email: string, password: string): Promise<{ user: any; token: string }> {
    const res = await this.request<{ user: any; token: string }>('/.netlify/functions/auth-login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    this.setToken(res.token);
    return res;
  }

  public static async fetchCurrentUser(): Promise<any> {
    return this.request('/.netlify/functions/auth-me', { method: 'GET' });
  }

  // --- CADET ENDPOINTS ---
  public static async fetchCadets(yearLevel?: string, search?: string): Promise<any[]> {
    const params = new URLSearchParams();
    if (yearLevel) params.append('yearLevel', yearLevel);
    if (search) params.append('search', search);
    return this.request(`/.netlify/functions/cadets?${params.toString()}`);
  }

  public static async createCadet(cadet: any): Promise<any> {
    return this.request('/.netlify/functions/cadets', {
      method: 'POST',
      body: JSON.stringify(cadet)
    });
  }

  // --- CLASS SESSION ENDPOINTS ---
  public static async fetchClasses(): Promise<any[]> {
    return this.request('/.netlify/functions/classes', { method: 'GET' });
  }

  public static async createClass(classData: any): Promise<any> {
    return this.request('/.netlify/functions/classes', {
      method: 'POST',
      body: JSON.stringify(classData)
    });
  }

  // --- ATTENDANCE ENDPOINTS ---
  public static async fetchAttendance(classId: string): Promise<any[]> {
    return this.request(`/.netlify/functions/attendance?classId=${classId}`);
  }

  public static async submitAttendance(classId: string, records: any[], clientOperationId?: string): Promise<any> {
    return this.request('/.netlify/functions/attendance', {
      method: 'POST',
      body: JSON.stringify({ classId, records, clientOperationId })
    });
  }

  public static async editAttendance(attendanceRecordId: string, newStatus: string, reason: string): Promise<any> {
    return this.request('/.netlify/functions/attendance', {
      method: 'PATCH',
      body: JSON.stringify({ attendanceRecordId, newStatus, reason })
    });
  }

  public static async verifyQR(classId: string, qrSessionCode: string): Promise<any> {
    return this.request('/.netlify/functions/qr-verify', {
      method: 'POST',
      body: JSON.stringify({ classId, qrSessionCode })
    });
  }

  public static async promoteCadets(cadetIds: string[], targetYearLevel: string, academicSessionId?: string): Promise<any> {
    return this.request('/.netlify/functions/promotions', {
      method: 'POST',
      body: JSON.stringify({ cadetIds, targetYearLevel, academicSessionId })
    });
  }

  public static async fetchAttendanceReports(): Promise<any> {
    return this.request('/.netlify/functions/reports', { method: 'GET' });
  }
}
