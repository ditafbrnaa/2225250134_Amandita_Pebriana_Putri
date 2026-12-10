import { describe, expect, it } from 'vitest';
import { MAX_HINT_LEVEL, nextHintLevel, tutorAccess } from '../lib/tutorGuard.js';

const profile = { name: 'X', token: 's1.abc' };
const preDone = { pre: { status: 'submitted' } };

describe('tutorAccess', () => {
  it('butuh backend dan login', () => {
    expect(tutorAccess({ backendEnabled: false, profile, attempts: preDone }).reason).toBe('no-backend');
    expect(tutorAccess({ backendEnabled: true, profile: { name: 'X' }, attempts: preDone }).reason).toBe('no-login');
  });

  it('terkunci selama tes berlangsung', () => {
    expect(tutorAccess({ backendEnabled: true, profile, attempts: preDone, examActive: true }).reason).toBe('exam');
    const preRunning = { pre: { status: 'in_progress' } };
    expect(tutorAccess({ backendEnabled: true, profile, attempts: preRunning }).reason).toBe('exam');
  });

  it('posttest yang belum dikumpulkan hanya mengunci saat halaman tesnya terbuka', () => {
    const postRunning = { ...preDone, post: { status: 'in_progress' } };
    expect(tutorAccess({ backendEnabled: true, profile, attempts: postRunning }).open).toBe(true);
    expect(tutorAccess({ backendEnabled: true, profile, attempts: postRunning, examActive: true }).reason).toBe('exam');
  });

  it('terbuka tanpa harus mengerjakan pretest dulu', () => {
    expect(tutorAccess({ backendEnabled: true, profile, attempts: {} }).open).toBe(true);
    expect(tutorAccess({ backendEnabled: true, profile, attempts: preDone }).open).toBe(true);
  });
});

describe('nextHintLevel', () => {
  it('naik bertahap sampai batas', () => {
    expect(nextHintLevel(0)).toBe(1);
    expect(nextHintLevel(2)).toBe(3);
    expect(nextHintLevel(MAX_HINT_LEVEL)).toBe(MAX_HINT_LEVEL);
  });
});
