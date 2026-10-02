import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Shield, RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught Portal Error:', error, errorInfo);
  }

  private handleResetCache = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {
      console.error('Error clearing storage:', e);
    }
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between font-sans">
          {/* Header */}
          <header className="bg-[#0a192f] text-white border-t-4 border-[#FF9933] shadow-md p-4">
            <div className="max-w-7xl mx-auto flex items-center space-x-3">
              <div className="w-10 h-10 rounded bg-[#556b2f] border border-amber-500 flex items-center justify-center font-bold text-white text-sm">
                16R
              </div>
              <div>
                <h1 className="text-lg font-bold font-serif">16 Raj BN NCC</h1>
                <p className="text-xs text-amber-400">Official College Unit Portal</p>
              </div>
            </div>
          </header>

          {/* Main Error Content */}
          <main className="max-w-xl mx-auto px-4 py-12 text-center space-y-6">
            <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto border-2 border-amber-300">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-serif text-slate-900">
                Portal Loaded with Update Notice
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                The 16 Raj BN NCC Portal has recently been updated. Local cached browser data has been detected. Please click the button below to reset local state and refresh the portal.
              </p>
            </div>

            {this.state.error && (
              <div className="bg-slate-100 p-3 rounded-lg border border-slate-200 text-left text-[11px] font-mono text-slate-700 overflow-x-auto">
                {this.state.error.message}
              </div>
            )}

            <button
              onClick={this.handleResetCache}
              className="px-6 py-3 bg-[#0a192f] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md inline-flex items-center space-x-2 transition-colors min-h-[44px]"
            >
              <RefreshCw className="w-4 h-4 text-amber-400" />
              <span>Reset Local Cache & Reload Portal</span>
            </button>
          </main>

          {/* Footer */}
          <footer className="bg-[#0a192f] text-slate-400 py-4 text-center text-xs border-t border-slate-800">
            Government Engineering College, Barmer • 16 Rajasthan Battalion NCC
          </footer>
        </div>
      );
    }

    return this.props.children;
  }
}
