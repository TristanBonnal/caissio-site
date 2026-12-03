"""Tests for deploy/bin/caissio-anonlog. Run: python3 -m unittest discover -s deploy/tests"""
import datetime
import importlib.machinery
import importlib.util
import os
import subprocess
import sys
import tempfile
import unittest

SCRIPT = os.path.join(os.path.dirname(__file__), '..', 'bin', 'caissio-anonlog')


def load_anonlog():
    loader = importlib.machinery.SourceFileLoader('caissio_anonlog', SCRIPT)
    spec = importlib.util.spec_from_loader('caissio_anonlog', loader)
    module = importlib.util.module_from_spec(spec)
    loader.exec_module(module)
    return module


anonlog = load_anonlog()


class AnonymizeAddressTest(unittest.TestCase):
    def test_ipv4_keeps_24_bits(self):
        self.assertEqual(anonlog.anonymize_address('203.0.113.42'), '203.0.113.0')

    def test_ipv6_keeps_48_bits(self):
        self.assertEqual(anonlog.anonymize_address('2001:db8:85a3:8d3:1319:8a2e:370:7348'), '2001:db8:85a3::')

    def test_ipv4_mapped_ipv6_is_treated_as_ipv4(self):
        self.assertEqual(anonlog.anonymize_address('::ffff:203.0.113.42'), '203.0.113.0')

    def test_anything_else_is_dropped(self):
        self.assertEqual(anonlog.anonymize_address('example.org'), '-')
        self.assertEqual(anonlog.anonymize_address(''), '-')


class AccessLineTest(unittest.TestCase):
    def test_first_field_anonymised_rest_untouched(self):
        line = '203.0.113.42 - - [03/Dec/2026:16:00:00 +0100] "GET /en/ HTTP/1.1" 200 5120 "-" "Mozilla/5.0"\n'
        self.assertEqual(
            anonlog.anonymize_access_line(line),
            '203.0.113.0 - - [03/Dec/2026:16:00:00 +0100] "GET /en/ HTTP/1.1" 200 5120 "-" "Mozilla/5.0"\n',
        )

    def test_ipv6_client(self):
        line = '2001:db8:85a3:8d3::7348 - - [03/Dec/2026:16:00:00 +0100] "GET / HTTP/1.1" 200 1 "-" "-"\n'
        self.assertTrue(anonlog.anonymize_access_line(line).startswith('2001:db8:85a3:: - - ['))

    def test_line_without_space(self):
        self.assertEqual(anonlog.anonymize_access_line('203.0.113.42\n'), '203.0.113.0\n')


class ErrorLineTest(unittest.TestCase):
    def test_client_ipv4_with_port(self):
        line = '[Thu Dec 03 16:00:00.000000 2026] [core:info] [pid 1:tid 2] [client 203.0.113.42:51234] AH00128: File does not exist: /srv/x\n'
        self.assertEqual(
            anonlog.anonymize_error_line(line),
            '[Thu Dec 03 16:00:00.000000 2026] [core:info] [pid 1:tid 2] [client 203.0.113.0] AH00128: File does not exist: /srv/x\n',
        )

    def test_client_ipv6_with_port(self):
        line = '[x] [ssl:info] [pid 1] [client 2001:db8:85a3:8d3::7348:51234] AH01964: Connection established\n'
        self.assertIn('[client 2001:db8:85a3::]', anonlog.anonymize_error_line(line))

    def test_other_ipv4_in_message(self):
        line = '[x] [proxy:error] [pid 1] AH00957: connect to 198.51.100.7 failed, referer: https://caissio.app/\n'
        self.assertEqual(
            anonlog.anonymize_error_line(line),
            '[x] [proxy:error] [pid 1] AH00957: connect to 198.51.100.0 failed, referer: https://caissio.app/\n',
        )

    def test_line_without_address_untouched(self):
        line = '[x] [mpm_event:notice] [pid 1] AH00489: Apache/2.4.67 (Debian) configured\n'
        self.assertEqual(anonlog.anonymize_error_line(line), line)


class FakeClock:
    def __init__(self, day):
        self.day = day

    def __call__(self):
        return self.day


class DailyLogTest(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.mkdtemp()
        self.clock = FakeClock(datetime.date(2026, 12, 10))

    def path(self, name):
        return os.path.join(self.directory, name)

    def touch(self, name):
        with open(self.path(name), 'w') as handle:
            handle.write('old\n')

    def test_writes_to_a_file_per_kind_and_day(self):
        log = anonlog.DailyLog(self.directory, 'access', self.clock)
        log.write('one\n')
        self.clock.day = datetime.date(2026, 12, 11)
        log.write('two\n')
        log.close()
        with open(self.path('access-2026-12-10.log')) as handle:
            self.assertEqual(handle.read(), 'one\n')
        with open(self.path('access-2026-12-11.log')) as handle:
            self.assertEqual(handle.read(), 'two\n')

    def test_files_are_not_world_readable(self):
        log = anonlog.DailyLog(self.directory, 'access', self.clock)
        log.write('one\n')
        log.close()
        self.assertEqual(os.stat(self.path('access-2026-12-10.log')).st_mode & 0o777, 0o640)

    def test_keeps_seven_days_at_start(self):
        for day in range(1, 11):
            self.touch('access-2026-12-%02d.log' % day)
        self.touch('error-2026-12-01.log')
        self.touch('notes.txt')
        anonlog.DailyLog(self.directory, 'access', self.clock).close()
        remaining = sorted(os.listdir(self.directory))
        self.assertEqual(
            remaining,
            ['access-2026-12-%02d.log' % day for day in range(4, 11)] + ['error-2026-12-01.log', 'notes.txt'],
        )

    def test_cleans_up_when_the_day_changes(self):
        log = anonlog.DailyLog(self.directory, 'error', self.clock)
        log.write('a\n')
        self.touch('error-2026-12-04.log')
        self.clock.day = datetime.date(2026, 12, 11)
        log.write('b\n')
        log.close()
        self.assertNotIn('error-2026-12-04.log', os.listdir(self.directory))
        self.assertIn('error-2026-12-10.log', os.listdir(self.directory))


class MainTest(unittest.TestCase):
    def test_reads_stdin_and_writes_anonymised_lines(self):
        directory = tempfile.mkdtemp()
        line = b'203.0.113.42 - - [03/Dec/2026:16:00:00 +0100] "GET /\xe9 HTTP/1.1" 404 1 "-" "-"\n'
        result = subprocess.run([sys.executable, SCRIPT, directory, 'access'], input=line, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        files = os.listdir(directory)
        self.assertEqual(len(files), 1)
        self.assertRegex(files[0], r'^access-\d{4}-\d{2}-\d{2}\.log$')
        with open(os.path.join(directory, files[0]), 'rb') as handle:
            self.assertEqual(handle.read(), line.replace(b'203.0.113.42', b'203.0.113.0'))

    def test_refuses_an_unknown_kind(self):
        result = subprocess.run([sys.executable, SCRIPT, tempfile.mkdtemp(), 'other'], input=b'', capture_output=True)
        self.assertNotEqual(result.returncode, 0)


if __name__ == '__main__':
    unittest.main()
