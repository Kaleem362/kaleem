import type { Project } from '../../../types/index.js';

type Props = {
  title: string;
  previews: NonNullable<Project['caseStudy']>['previews'];
};

export function CaseStudyPreviews({ title, previews }: Props) {
  return (
    <div className={previews.length === 1 ? 'case-previews case-previews-single' : 'case-previews'}>
      {previews.map(({ device, file, width, height }) => (
        <figure key={device} className={`case-preview case-preview-${device.toLowerCase()}`}>
          <a href={file} target="_blank" rel="noreferrer" aria-label={`Open full-size ${device.toLowerCase()} screenshot of ${title}`}>
            <img src={file} alt={`${title} homepage in a ${device.toLowerCase()} browser`} width={width} height={height} loading="lazy" decoding="async" />
          </a>
          <figcaption>{device} screenshot</figcaption>
        </figure>
      ))}
    </div>
  );
}
